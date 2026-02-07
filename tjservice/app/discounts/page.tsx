'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { discountsAPI } from '@/lib/api';
import { Discount } from '@/types';

export default function DiscountsPage() {
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDiscounts = async () => {
      try {
        const data = await discountsAPI.getActive();
        setDiscounts(data);
      } catch (err) {
        setError('Failed to load discounts');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadDiscounts();
  }, []);

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-red-600 via-red-500 to-red-600 text-white py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h1 className="text-5xl md:text-6xl font-black mb-4">🎉 ГОРЯЧИЕ СКИДКИ</h1>
            <p className="text-xl text-red-100">
              Не пропусти! Самые выгодные предложения только для тебя
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {loading && (
            <div className="flex justify-center items-center min-h-screen">
              <div className="text-gray-500 text-lg">⏳ Загрузка скидок...</div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-lg font-semibold">
              ❌ {error}
            </div>
          )}

          {!loading && discounts.length === 0 && (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">😴</div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Нет активных скидок</h2>
              <p className="text-gray-600 text-lg">Заходи позже, может быть что-то новенькое!</p>
            </div>
          )}

          {!loading && discounts.length > 0 && (
            <>
              {/* Discounts Grid */}
              <div className="grid md:grid-cols-3 gap-8 mb-16">
                {discounts.map((discount) => (
                  <div
                    key={discount.id}
                    className="group relative bg-gradient-to-br from-red-500 to-red-600 text-white p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105"
                  >
                    {/* Background animation */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-white transition-opacity"></div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="text-7xl font-black mb-6 leading-none">
                        -{discount.percent}%
                      </div>
                      <h3 className="text-3xl font-black mb-3">{discount.title}</h3>
                      <p className="text-red-100 mb-6 leading-relaxed text-lg">{discount.description}</p>
                      <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                        <p className="text-sm text-red-100">Действительно до</p>
                        <p className="text-2xl font-black text-white">
                          {new Date(discount.end_date).toLocaleDateString('ru-RU', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Products Section */}
              <div className="mb-8">
                <h2 className="text-5xl font-black text-slate-900 mb-4">Товары со скидками</h2>
                <p className="text-gray-600 text-lg mb-8">Товары, на которые действуют скидки</p>
              </div>

              {/* Products for each discount */}
              {discounts.map((discount) => (
                discount.products.length > 0 && (
                  <div key={discount.id} className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      {discount.title} - {discount.products.length} товаров
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {discount.products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  </div>
                )
              ))}
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
