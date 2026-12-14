import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, ShoppingBag, PackageCheck, Download } from 'lucide-react';
import httpClient from '../api/httpClient';
import { useCart } from '../context/CartContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    httpClient.get(`/products/${id}`)
      .then(({ data }) => setProduct(data))
      .catch(() => setError('Product not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-center text-slate-500 py-14">Loading product...</p>;
  if (error || !product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14 text-center">
        <p className="text-rose-600 mb-4">{error}</p>
        <Link to="/" className="text-indigo-600 hover:underline">Back to catalog</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-indigo-600 mb-6">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Catalog</span>
      </Link>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full bg-indigo-50 text-indigo-700">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            {product.productType === 'DIGITAL' ? <Download className="w-4 h-4" /> : <PackageCheck className="w-4 h-4" />}
            {product.productType}
          </span>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-3">{product.name}</h1>
        <p className="text-slate-600 mb-6 leading-relaxed">{product.description}</p>

        <div className="bg-slate-50 rounded-xl p-4 mb-6 text-sm text-slate-700 space-y-1">
          {product.productType === 'PHYSICAL' ? (
            <>
              <p><span className="font-medium">Weight:</span> {product.weightKg} kg</p>
              <p><span className="font-medium">Dimensions:</span> {product.dimensions}</p>
            </>
          ) : (
            <>
              <p><span className="font-medium">License Type:</span> {product.licenseType}</p>
              <p><span className="font-medium">Delivery:</span> Instant digital download</p>
            </>
          )}
          <p><span className="font-medium">Availability:</span> {product.stock} units in stock</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <span className="text-3xl font-bold text-slate-900">${Number(product.price).toFixed(2)}</span>

          <div className="flex items-center gap-3">
            <input
              type="number"
              min={1}
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
              className="w-20 px-3 py-2 border border-slate-300 rounded-lg text-sm text-center"
            />
            <button
              disabled={product.stock <= 0}
              onClick={() => addToCart(product, quantity)}
              className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:bg-slate-300 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
