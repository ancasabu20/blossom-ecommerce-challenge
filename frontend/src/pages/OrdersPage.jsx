import { useEffect, useState } from 'react';
import httpClient from '../api/httpClient';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    httpClient.get('/orders')
      .then(({ data }) => setOrders(data))
      .catch(() => setError('Unable to load order history.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center text-slate-500 py-14">Loading orders...</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">My Orders</h1>

      {error && <div className="p-4 mb-6 bg-rose-50 text-rose-700 rounded-lg text-sm">{error}</div>}

      {orders.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-slate-600">
          You have not placed any orders yet.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
                <div>
                  <span className="font-bold text-slate-900">Order #{order.id}</span>
                  <span className="ml-3 text-xs text-slate-500">
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                    {order.status}
                  </span>
                  <span className="font-bold text-slate-900">${Number(order.totalAmount).toFixed(2)}</span>
                </div>
              </div>

              <ul className="divide-y divide-slate-100 text-sm">
                {order.items.map((item, idx) => (
                  <li key={idx} className="py-2 flex items-center justify-between text-slate-700">
                    <span>{item.productName} <span className="text-slate-400">× {item.quantity}</span></span>
                    <span className="font-medium">${Number(item.subtotal).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
