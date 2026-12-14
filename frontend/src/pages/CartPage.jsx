import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import httpClient from '../api/httpClient';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, totalAmount } = useCart();
  const { isAuthenticated } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/cart' } } });
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const payload = {
        items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
      };
      await httpClient.post('/orders', payload);
      clearCart();
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.detail || 'Could not place order. Check available stock.');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h1>
        <p className="text-slate-600 mb-6">Explore the catalog to add products before checking out.</p>
        <Link to="/" className="inline-block bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700">
          Browse Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Shopping Cart</h1>

      {error && <div className="p-4 mb-6 bg-rose-50 text-rose-700 rounded-lg text-sm">{error}</div>}

      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-200 mb-6">
        {items.map(({ product, quantity }) => (
          <div key={product.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-semibold text-slate-900">{product.name}</h2>
              <p className="text-sm text-slate-500">${Number(product.price).toFixed(2)} each · {product.stock} available</p>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <input
                type="number"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(e) => updateQuantity(product.id, Number(e.target.value))}
                className="w-20 px-2.5 py-1.5 border border-slate-300 rounded-lg text-sm text-center"
              />
              <span className="font-semibold text-slate-900 w-24 text-right">
                ${(Number(product.price) * quantity).toFixed(2)}
              </span>
              <button
                onClick={() => removeFromCart(product.id)}
                className="text-slate-400 hover:text-rose-600 cursor-pointer"
                aria-label="Remove item"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-sm text-slate-500">Order Total</span>
          <p className="text-2xl font-bold text-slate-900">${totalAmount.toFixed(2)}</p>
        </div>

        <button
          onClick={handleCheckout}
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-indigo-700 disabled:opacity-60 cursor-pointer"
        >
          <span>{isAuthenticated ? (submitting ? 'Placing Order...' : 'Confirm Order') : 'Sign In to Checkout'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
