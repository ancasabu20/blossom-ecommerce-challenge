import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import CatalogPage from '../CatalogPage';
import { CartProvider } from '../../context/CartContext';
import httpClient from '../../api/httpClient';

jest.mock('../../api/httpClient', () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn() },
}));

const mockProducts = [
  {
    id: 1,
    name: 'Blossom Mechanical Keyboard K8',
    description: 'Wireless mechanical keyboard',
    price: 129.99,
    stock: 10,
    category: 'Electronics',
    productType: 'PHYSICAL',
    dimensions: '35x12x4 cm',
    weightKg: 0.85,
  },
];

describe('CatalogPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  test('loads and displays products from the API and filters by search term', async () => {
    httpClient.get.mockResolvedValue({ data: { content: mockProducts } });

    render(
      <MemoryRouter>
        <CartProvider>
          <CatalogPage />
        </CartProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText('Blossom Mechanical Keyboard K8')).toBeInTheDocument();
    expect(screen.getByText('$129.99')).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText('Search by name...'), {
      target: { value: 'Keyboard' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Filter' }));

    await waitFor(() => {
      expect(httpClient.get).toHaveBeenLastCalledWith('/products', {
        params: { name: 'Keyboard' },
      });
    });
  });

  test('shows error message when product fetch fails', async () => {
    httpClient.get.mockRejectedValue(new Error('Network error'));

    render(
      <MemoryRouter>
        <CartProvider>
          <CatalogPage />
        </CartProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText(/Unable to load products/i)).toBeInTheDocument();
  });
});
