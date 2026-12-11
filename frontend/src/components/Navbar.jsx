import { Link, useNavigate } from 'react-router';
import { ShoppingCart, Package, LogOut, Store } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600">
          <Store className="w-6 h-6" />
          <span>Blossom Store</span>
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium text-slate-700">
          <Link to="/" className="hover:text-indigo-600">Catalog</Link>

          <Link to="/cart" className="relative flex items-center gap-1 hover:text-indigo-600">
            <ShoppingCart className="w-5 h-5" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="ml-1 px-2 py-0.5 text-xs font-semibold bg-indigo-600 text-white rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/orders" className="flex items-center gap-1 hover:text-indigo-600">
                <Package className="w-4 h-4" />
                <span>My Orders</span>
              </Link>
              <span className="text-slate-400 hidden sm:inline">|</span>
              <span className="text-slate-600 hidden sm:inline">{user.fullName}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-rose-600 hover:text-rose-700 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-indigo-600">Login</Link>
              <Link
                to="/register"
                className="bg-indigo-600 text-white px-3.5 py-1.5 rounded-lg hover:bg-indigo-700"
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
