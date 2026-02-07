'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { productsAPI } from '@/lib/api';
import { ProductDetail, Product } from '@/types';
import { useCart } from '@/hooks/useCart';

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const [productData, relatedData] = await Promise.all([
          productsAPI.getBySlug(slug),
          productsAPI.getRelated(slug),
        ]);
        setProduct(productData);
        setRelatedProducts(relatedData);
        if (productData.main_image) {
          setSelectedImage(productData.main_image);
        }
      } catch (err) {
        setError('Товар не найден');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [slug]);

  const handleAddToCart = () => {
    if (product) {
      addItem({
        productId: product.id,
        name: product.name,
        price: parseFloat(product.current_price),
        quantity,
        image: product.main_image,
      });
      alert('Товар добавлен в корзину');
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="flex justify-center items-center min-h-screen">
          <div className="text-gray-500">Загрузка...</div>
        </div>
        <Footer />
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Header />
        <div className="flex justify-center items-center min-h-screen">
          <div className="text-red-500 text-center">
            <h2 className="text-2xl font-bold mb-2">404</h2>
            <p>{error || 'Товар не найден'}</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const images = product.images;
  const mainImage = selectedImage || product.main_image;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-6 text-sm text-gray-600">
            Главная / Товары / {product.category_name} / {product.name}
          </div>

          <div className="grid md:grid-cols-2 gap-8 bg-white p-6 rounded-lg shadow-sm">
            {/* Images */}
            <div>
              <div className="mb-4 relative h-96 bg-gray-100 rounded-lg overflow-hidden">
                {mainImage ? (
                  <Image
                    src={mainImage}
                    alt={product.name}
                    fill
                    className="object-contain"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    Нет изображения
                  </div>
                )}
              </div>
              {images.length > 0 && (
                <div className="grid grid-cols-4 gap-2">
                  {images.map((img) => (
                    <button
                      key={img.id}
                      onClick={() => setSelectedImage(img.image)}
                      className={`relative h-20 rounded-lg border-2 overflow-hidden ${
                        selectedImage === img.image ? 'border-blue-600' : 'border-gray-200'
                      }`}
                    >
                      <Image
                        src={img.image}
                        alt={img.alt_text}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              {/* Discount Badge */}
              {product.discount_percent > 0 && (
                <div className="inline-block bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-bold mb-4">
                  -{product.discount_percent}%
                </div>
              )}

              {/* Title & Brand */}
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-lg text-gray-600 mb-4">Бренд: {product.brand}</p>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-blue-600">{product.current_price}₽</span>
                  {product.discount_price && (
                    <span className="text-xl text-gray-500 line-through">{product.price}₽</span>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="font-bold text-lg mb-2">Описание</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              {/* Specifications */}
              {Object.keys(product.specs).length > 0 && (
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-3">Характеристики</h3>
                  <div className="space-y-2">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-gray-200">
                        <span className="text-gray-600 capitalize">{key}:</span>
                        <span className="font-semibold text-gray-900">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Stock */}
              <div className="mb-6">
                <div className={`inline-block px-4 py-2 rounded-lg font-semibold ${
                  product.stock_quantity > 0
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {product.stock_quantity > 0
                    ? `В наличии (${product.stock_quantity})`
                    : 'Нет в наличии'}
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              {product.is_available && (
                <div className="mb-6 space-y-3">
                  <div className="flex items-center gap-4">
                    <label className="font-semibold text-gray-700">Количество:</label>
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-3 py-2 text-gray-600 hover:bg-gray-100"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                        className="w-16 px-2 py-2 text-center border-l border-r border-gray-300"
                      />
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-3 py-2 text-gray-600 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition"
                  >
                    Добавить в корзину
                  </button>
                  <button className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-3 rounded-lg transition">
                    Связаться с продавцом
                  </button>
                </div>
              )}

              {/* Category Info */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Категория:</strong> {product.category_name}
                </p>
                <p className="text-sm text-gray-700 mt-2">
                  <strong>Добавлено:</strong> {new Date(product.created_at).toLocaleDateString('ru-RU')}
                </p>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Похожие товары</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
