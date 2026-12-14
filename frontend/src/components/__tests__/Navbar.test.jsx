import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import Navbar from '../Navbar';
import { AuthProvider } from '../../context/AuthContext';
import { CartProvider } from '../../context/CartContext';

jest.mock('../../api/httpClient', () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn() },
}));

describe('Navbar', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('renders Login and Sign Up links when user is not authenticated', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <CartProvider>
            <Navbar />
          </CartProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Blossom Store')).toBeInTheDocument();
    expect(screen.getByText('Login')).toBeInTheDocument();
    expect(screen.getByText('Sign Up')).toBeInTheDocument();
  });

  test('renders user name, cart badge, and logs out when authenticated', () => {
    localStorage.setItem('blossom_user', JSON.stringify({ fullName: 'Andrea Dev', email: 'andrea@test.com' }));
    localStorage.setItem('blossom_cart', JSON.stringify([{ product: { id: 1, price: 50, stock: 5 }, quantity: 2 }]));

    render(
      <MemoryRouter>
        <AuthProvider>
          <CartProvider>
            <Navbar />
          </CartProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Andrea Dev')).toBeInTheDocument();
    expect(screen.getByText('My Orders')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /logout/i }));
    expect(screen.getByText('Login')).toBeInTheDocument();
  });
});
