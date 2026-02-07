'use client';

import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { ProductFiltersComponent } from '@/components/ProductFilters';
import { productsAPI } from '@/lib/api';
import { Product, ProductFilters } from '@/types';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<ProductFilters>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [brands, setBrands] = useState<string[]>([]);
  const [sorting, setSorting] = useState<string>('');

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await productsAPI.getAll(filters, page);
        setProducts(data.results || []);
        setTotalPages(Math.ceil((data.count || 0) / 12));

        // Extract unique brands
        const uniqueBrands = [...new Set(data.results?.map((p) => p.brand) || [])];
        setBrands(uniqueBrands as string[]);
      } catch (err) {
        setError('Failed to load products');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [filters, page]);

  const handleFilterChange = (newFilters: ProductFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleSortingChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSorting(e.target.value);
    const newFilters = { ...filters, ordering: e.target.value || undefined };
    setFilters(newFilters);
    setPage(1);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Каталог техники</h1>
            <p className="text-gray-600">Найди нужный товар с помощью фильтров</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="md:col-span-1">
              <ProductFiltersComponent
                filters={filters}
                onFilterChange={handleFilterChange}
                brands={brands}
                priceRange={{ min: 0, max: 500000 }}
              />
            </div>

            {/* Products */}
            <div className="md:col-span-3">
              {/* Sorting */}
              <div className="mb-6 flex justify-between items-center">
                <p className="text-gray-600">
                  {loading ? 'Загрузка...' : `Найдено товаров: ${products.length}`}
                </p>
                <select
                  value={sorting}
                  onChange={handleSortingChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
                >
                  <option value="">По умолчанию</option>
                  <option value="price">Цена: возрастание</option>
                  <option value="-price">Цена: убывание</option>
                  <option value="-created_at">Новинки</option>
                  <option value="name">Название: A-Z</option>
                </select>
              </div>

              {/* Loading */}
              {loading && (
                <div className="flex justify-center items-center h-64">
                  <div className="text-gray-500">Загрузка товаров...</div>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              {/* Products Grid */}
              {!loading && products.length > 0 && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {products.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => setPage(Math.max(1, page - 1))}
                        disabled={page === 1}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50"
                      >
                        ← Назад
                      </button>
                      {Array.from({ length: totalPages }).map((_, i) => (
                        <button
                          key={i + 1}
                          onClick={() => setPage(i + 1)}
                          className={`px-4 py-2 rounded-lg ${
                            page === i + 1
                              ? 'bg-blue-600 text-white'
                              : 'border border-gray-300 hover:bg-gray-100'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                      <button
                        onClick={() => setPage(Math.min(totalPages, page + 1))}
                        disabled={page === totalPages}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50"
                      >
                        Далее →
                      </button>
                    </div>
                  )}
                </>
              )}

              {/* Empty State */}
              {!loading && products.length === 0 && (
                <div className="text-center py-16">
                  <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Товары не найдены</h3>
                  <p className="text-gray-600">Попробуйте изменить фильтры</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
