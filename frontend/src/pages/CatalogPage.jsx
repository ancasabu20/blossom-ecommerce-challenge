import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Search, ShoppingBag, PackageCheck, Download } from 'lucide-react';
import httpClient from '../api/httpClient';
import { useCart } from '../context/CartContext';

export default function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ name: '', category: '', minPrice: '', maxPrice: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  const fetchProducts = async (activeFilters = filters) => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (activeFilters.name) params.name = activeFilters.name;
      if (activeFilters.category) params.category = activeFilters.category;
      if (activeFilters.minPrice) params.minPrice = activeFilters.minPrice;
      if (activeFilters.maxPrice) params.maxPrice = activeFilters.maxPrice;

      const { data } = await httpClient.get('/products', { params });
      setProducts(data.content || []);
    } catch {
      setError('Unable to load products. Verify the backend is running on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchProducts(filters);
  };

  const handleReset = () => {
    const empty = { name: '', category: '', minPrice: '', maxPrice: '' };
    setFilters(empty);
    fetchProducts(empty);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Product Catalog</h1>
        <p className="text-slate-600 text-sm">Filter physical hardware and instant digital licenses.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by name..."
            value={filters.name}
            onChange={(e) => setFilters({ ...filters, name: e.target.value })}
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>

        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Office">Office</option>
          <option value="Software">Software</option>
          <option value="Books">Books</option>
        </select>

        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Min price ($)"
          value={filters.minPrice}
          onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
        />

        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Max price ($)"
          value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
        />

        <div className="flex gap-2">
          <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-indigo-700 cursor-pointer">
            Filter
          </button>
          <button type="button" onClick={handleReset} className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 hover:bg-slate-50 cursor-pointer">
            Reset
          </button>
        </div>
      </form>

      {error && <div className="p-4 mb-6 bg-rose-50 text-rose-700 rounded-lg text-sm">{error}</div>}

      {loading ? (
        <p className="text-slate-500 text-center py-12">Loading catalog...</p>
      ) : products.length === 0 ? (
        <p className="text-slate-500 text-center py-12">No products match the selected filters.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                    {product.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    {product.productType === 'DIGITAL' ? <Download className="w-3.5 h-3.5" /> : <PackageCheck className="w-3.5 h-3.5" />}
                    {product.productType}
                  </span>
                </div>

                <Link to={`/products/${product.id}`} className="block text-lg font-semibold text-slate-900 hover:text-indigo-600 mb-1">{product.name}</Link>
                <p className="text-sm text-slate-600 mb-3">{product.description}</p>

                {product.productType === 'PHYSICAL' && product.dimensions && (
                  <p className="text-xs text-slate-500 mb-3">Dimensions: {product.dimensions} ({product.weightKg} kg)</p>
                )}
                {product.productType === 'DIGITAL' && product.licenseType && (
                  <p className="text-xs text-slate-500 mb-3">License: {product.licenseType}</p>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xl font-bold text-slate-900">${Number(product.price).toFixed(2)}</span>
                  <p className="text-xs text-slate-500">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
                </div>

                <button
                  disabled={product.stock <= 0}
                  onClick={() => addToCart(product, 1)}
                  className="inline-flex items-center gap-1.5 bg-indigo-600 text-white px-3.5 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:bg-slate-300 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
