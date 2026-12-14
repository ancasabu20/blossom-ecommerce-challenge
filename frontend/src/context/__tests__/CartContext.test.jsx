import { render, screen, fireEvent } from '@testing-library/react';
import { CartProvider, useCart } from '../CartContext';

const sampleProduct = {
  id: 1,
  name: 'Mechanical Keyboard',
  price: 100,
  stock: 3,
};

function CartTestConsumer() {
  const { items, totalItems, totalAmount, addToCart, updateQuantity, removeFromCart, clearCart } = useCart();

  return (
    <div>
      <span data-testid="total-items">{totalItems}</span>
      <span data-testid="total-amount">{totalAmount.toFixed(2)}</span>
      <span data-testid="items-count">{items.length}</span>
      <button onClick={() => addToCart(sampleProduct, 2)}>Add Two</button>
      <button onClick={() => updateQuantity(1, 5)}>Exceed Stock</button>
      <button onClick={() => removeFromCart(1)}>Remove</button>
      <button onClick={clearCart}>Clear</button>
    </div>
  );
}

describe('CartContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('adds items, caps quantity by stock, and removes items', () => {
    render(
      <CartProvider>
        <CartTestConsumer />
      </CartProvider>
    );

    expect(screen.getByTestId('total-items')).toHaveTextContent('0');

    fireEvent.click(screen.getByRole('button', { name: 'Add Two' }));
    expect(screen.getByTestId('total-items')).toHaveTextContent('2');
    expect(screen.getByTestId('total-amount')).toHaveTextContent('200.00');

    fireEvent.click(screen.getByRole('button', { name: 'Exceed Stock' }));
    expect(screen.getByTestId('total-items')).toHaveTextContent('3');
    expect(screen.getByTestId('total-amount')).toHaveTextContent('300.00');

    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(screen.getByTestId('items-count')).toHaveTextContent('0');
  });
});
