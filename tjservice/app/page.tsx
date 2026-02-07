import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { productsAPI, discountsAPI } from '@/lib/api';
import Link from 'next/link';

export const metadata = {
  title: 'JTService - Продажа и ремонт техники',
  description: 'Купить электронику по выгодной цене. Ремонт телефонов, ноутбуков и аксессуаров. Быстрая доставка и гарантия.',
};

async function HomePage() {
  let featuredProducts: any[] = [];
  let onSaleProducts: any[] = [];
  let activeDiscounts: any[] = [];
  let error = null;

  try {
    [featuredProducts, onSaleProducts, activeDiscounts] = await Promise.all([
      productsAPI.getFeatured(),
      productsAPI.getOnSale(),
      discountsAPI.getActive(),
    ]);
  } catch (err) {
    error = 'Failed to load data';
    console.error(err);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "JTService",
    "url": "https://jtservice.kz",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://jtservice.kz/search?query={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 md:py-32 relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block mb-4 px-4 py-2 bg-yellow-400/20 border border-yellow-400/50 rounded-full">
                  <span className="text-yellow-300 text-sm font-semibold">🚀 #1 сервис техники в Астане</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-black mb-4 leading-tight">
                  <span className="bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">JTService</span>
                </h1>
                <p className="text-2xl font-bold mb-2 text-gray-100">Продажа. Ремонт. Обмен.</p>
                <p className="text-lg mb-8 text-gray-300 leading-relaxed">
                  Самые выгодные цены на электронику, профессиональный ремонт и 100% гарантия качества. Работаем без выходных!
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/products"
                    className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-yellow-400/50 transition transform hover:scale-105 text-center"
                  >
                    📱 Смотреть каталог
                  </Link>
                  <a
                    href="https://wa.me/77011010194"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-yellow-400 text-yellow-300 px-8 py-4 rounded-xl font-bold hover:bg-yellow-400/10 transition text-center"
                  >
                    💬 Заказать звонок
                  </a>
                </div>
                <div className="mt-8 flex gap-6">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">⭐</span>
                    <span className="text-sm text-gray-300"><span className="font-bold text-yellow-300">4.9</span>/5 рейтинг</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">✅</span>
                    <span className="text-sm text-gray-300"><span className="font-bold text-yellow-300">5000+</span> довольных клиентов</span>
                  </div>
                </div>
              </div>
              <div className="hidden md:flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-3xl blur-2xl opacity-20"></div>
                  <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-3xl p-8 relative">
                    <div className="text-center">
                      <svg className="w-40 h-40 mx-auto mb-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                      <p className="text-gray-300 text-lg font-semibold">Лучшие цены гарантированы!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Discounts Section */}
        {activeDiscounts.length > 0 && (
          <section className="py-16 bg-gradient-to-r from-red-500 to-red-600 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-96 h-96 bg-red-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <h2 className="text-4xl font-black mb-12 text-center">🎉 ГОРЯЧИЕ СКИДКИ</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {activeDiscounts.slice(0, 3).map((discount) => (
                  <Link
                    key={discount.id}
                    href={`/discounts/${discount.slug}`}
                    className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 hover:shadow-2xl transition transform hover:scale-105 cursor-pointer group"
                  >
                    <div className="text-6xl font-black text-red-600 mb-2">-{discount.percent}%</div>
                    <h3 className="font-bold text-2xl mb-3 text-slate-900 group-hover:text-red-600 transition">{discount.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{discount.description}</p>
                    <p className="text-xs text-gray-500">
                      ⏰ до {new Date(discount.end_date).toLocaleDateString('ru-RU')}
                    </p>
                  </Link>
                ))}
              </div>
              <div className="text-center mt-10">
                <Link
                  href="/discounts"
                  className="inline-block bg-white text-red-600 px-10 py-4 rounded-xl font-bold hover:bg-red-50 transition transform hover:scale-105"
                >
                  Все скидки →
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Featured Products */}
        {featuredProducts.length > 0 && (
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center mb-12">
                <div>
                  <h2 className="text-4xl font-black text-slate-900">⭐ Популярные товары</h2>
                  <p className="text-gray-600 mt-2">Самые востребованные товары у наших клиентов</p>
                </div>
                <Link href="/products" className="text-yellow-500 font-bold hover:text-yellow-600 text-lg">
                  Смотреть все →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* On Sale Products */}
        {onSaleProducts.length > 0 && (
          <section className="py-16 bg-gradient-to-b from-yellow-50 to-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center mb-12">
                <div>
                  <h2 className="text-4xl font-black text-slate-900">💰 РАСПРОДАЖА</h2>
                  <p className="text-gray-600 mt-2">Товары с максимальными скидками</p>
                </div>
                <Link href="/products?has_discount=true" className="text-yellow-500 font-bold hover:text-yellow-600 text-lg">
                  Все товары →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {onSaleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Services Section */}
        <section className="py-20 bg-gradient-to-b from-white to-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-slate-900 mb-4">🔥 Почему выбирают JTService?</h2>
              <p className="text-gray-600 text-lg">Мы предоставляем лучший сервис в городе</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl blur-xl group-hover:blur-2xl opacity-0 group-hover:opacity-100 transition"></div>
                  <div className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl p-8 relative border border-yellow-100">
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center mb-4 text-2xl">
                      🚀
                    </div>
                    <h3 className="font-bold text-2xl mb-3 text-slate-900">Молниеносно</h3>
                    <p className="text-gray-600 leading-relaxed">Доставим по городу за 24 часа. Ремонт обычно готов за день-два!</p>
                  </div>
                </div>
              </div>
              <div className="group">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-500 rounded-2xl blur-xl group-hover:blur-2xl opacity-0 group-hover:opacity-100 transition"></div>
                  <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 relative border border-green-100">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-500 rounded-xl flex items-center justify-center mb-4 text-2xl">
                      ✅
                    </div>
                    <h3 className="font-bold text-2xl mb-3 text-slate-900">Надёжно</h3>
                    <p className="text-gray-600 leading-relaxed">1 год гарантии на все работы. 100% оригинальные запчасти!</p>
                  </div>
                </div>
              </div>
              <div className="group">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-500 rounded-2xl blur-xl group-hover:blur-2xl opacity-0 group-hover:opacity-100 transition"></div>
                  <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 relative border border-blue-100">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl flex items-center justify-center mb-4 text-2xl">
                      💰
                    </div>
                    <h3 className="font-bold text-2xl mb-3 text-slate-900">Выгодно</h3>
                    <p className="text-gray-600 leading-relaxed">Самые низкие цены в городе + постоянные скидки и акции!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-800"></div>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-white">🔧 Требуется ремонт?</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Оставьте заявку прямо сейчас и получите бесплатную консультацию мастера в течение часа!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/repair"
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 px-10 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-yellow-400/50 transition transform hover:scale-105 text-lg"
              >
                Оставить заявку
              </Link>
              <a
                href="https://wa.me/77011010194"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-10 py-4 rounded-xl font-bold hover:bg-green-600 transition transform hover:scale-105 text-lg"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
