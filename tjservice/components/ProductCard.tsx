'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { ShoppingCart, Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link href={`/products/${product.slug}`}>
      <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 h-full overflow-hidden group">
        {/* Image Container */}
        <div className="relative h-56 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          {product.main_image ? (
            <Image
              src={product.main_image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <span className="text-4xl">📦</span>
            </div>
          )}
          
          {/* Discount Badge - Improved */}
          {product.discount_percent > 0 && (
            <div className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg transform -rotate-3">
              🔥 {product.discount_percent}%
            </div>
          )}
          
          {/* Availability Badge */}
          {!product.is_available && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
              <span className="text-white font-bold text-lg">❌ Нет в наличии</span>
            </div>
          )}
          
          {/* Favorite Button */}
          <button className="absolute top-3 left-3 bg-white rounded-full p-2 shadow-lg hover:bg-red-50 transition opacity-0 group-hover:opacity-100">
            <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Category & Brand */}
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-3 py-1 rounded-full">
              {product.category_name}
            </span>
            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded">
              {product.brand}
            </span>
          </div>

          {/* Name */}
          <h3 className="font-bold text-slate-900 mb-2 line-clamp-2 h-14 text-sm leading-tight">
            {product.name}
          </h3>

          {/* Price Section */}
          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-2xl font-black text-yellow-500">
              {product.current_price}₽
            </span>
            {product.discount_price && (
              <span className="text-sm text-gray-500 line-through font-medium">
                {product.price}₽
              </span>
            )}
          </div>

          {/* Stock Status */}
          <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${
            product.stock_quantity > 0 
              ? 'bg-green-100 text-green-700' 
              : 'bg-red-100 text-red-700'
          }`}>
            {product.stock_quantity > 0 
              ? `✅ В наличии (${product.stock_quantity})` 
              : '❌ Нет в наличии'}
          </div>

          {/* Button */}
          <button
            className={`w-full font-bold py-3 rounded-xl transition-all duration-300 transform group-hover:scale-105 flex items-center justify-center gap-2 ${
              product.is_available 
                ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 hover:shadow-lg hover:shadow-yellow-400/50' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!product.is_available}
          >
            <ShoppingCart className="w-4 h-4" />
            {product.is_available ? 'Купить' : 'Недоступно'}
          </button>
        </div>
      </div>
    </Link>
  );
};
