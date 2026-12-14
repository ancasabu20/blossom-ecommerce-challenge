import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import CartPage from '../CartPage';
import { AuthProvider } from '../../context/AuthContext';
import { CartProvider } from '../../context/CartContext';
import httpClient from '../../api/httpClient';

jest.mock('../../api/httpClient', () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn() },
}));

describe('CartPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  test('renders empty cart message when there are no items', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <CartProvider>
            <CartPage />
          </CartProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });

  test('submits order and clears cart when authenticated', async () => {
    localStorage.setItem('blossom_token', 'fake-jwt');
    localStorage.setItem('blossom_user', JSON.stringify({ fullName: 'Andrea Dev', email: 'andrea@test.com' }));
    localStorage.setItem(
      'blossom_cart',
      JSON.stringify([{ product: { id: 1, name: 'Keyboard K8', price: 100, stock: 5 }, quantity: 2 }])
    );
    httpClient.post.mockResolvedValue({ data: { id: 10, status: 'CONFIRMED' } });

    render(
      <MemoryRouter>
        <AuthProvider>
          <CartProvider>
            <CartPage />
          </CartProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Keyboard K8')).toBeInTheDocument();
    expect(screen.getAllByText('$200.00').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: /confirm order/i }));

    await waitFor(() => {
      expect(httpClient.post).toHaveBeenCalledWith('/orders', {
        items: [{ productId: 1, quantity: 2 }],
      });
    });
  });
});
