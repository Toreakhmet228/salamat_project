'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Zap, Phone, Clock } from 'lucide-react';

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Phone className="w-4 h-4" />
              <a href="tel:+77011010194" className="font-semibold hover:text-slate-800 transition">+7 701 101 01 94</a>
            </div>
            <div className="h-4 w-px bg-slate-900 opacity-30"></div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>10:00 - 20:00 (Без выходных)</span>
            </div>
          </div>
          <span className="text-xs font-semibold bg-slate-900 text-yellow-400 px-3 py-1 rounded-full">🚀 Самые выгодные цены!</span>
        </div>
      </div>

      <header className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b border-yellow-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-yellow-400/50 transition">
                <Zap className="w-7 h-7 text-slate-900" />
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-lg font-bold bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent">JTService</span>
                <span className="text-xs text-gray-500">Астана</span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1">
              <Link href="/products" className="px-4 py-2 text-gray-700 font-medium hover:bg-yellow-100 hover:text-yellow-600 transition rounded-lg">
                📱 Техника
              </Link>
              <Link href="/repair" className="px-4 py-2 text-gray-700 font-medium hover:bg-yellow-100 hover:text-yellow-600 transition rounded-lg">
                🔧 Ремонт
              </Link>
              <Link href="/discounts" className="px-4 py-2 text-gray-700 font-medium hover:bg-yellow-100 hover:text-yellow-600 transition rounded-lg">
                🎁 Скидки
              </Link>
              <Link href="/contacts" className="px-4 py-2 text-gray-700 font-medium hover:bg-yellow-100 hover:text-yellow-600 transition rounded-lg">
                📍 Контакты
              </Link>
              <a 
                href="https://wa.me/77011010194" 
                target="_blank" 
                rel="noopener noreferrer"
                className="ml-2 px-4 py-2 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition flex items-center space-x-1"
              >
                <span>💬</span>
                <span className="hidden lg:inline">WhatsApp</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-yellow-100 rounded-lg transition"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2 animate-in">
              <Link href="/products" className="block px-4 py-2 text-gray-700 hover:bg-yellow-100 hover:text-yellow-600 rounded-lg transition">
                📱 Техника
              </Link>
              <Link href="/repair" className="block px-4 py-2 text-gray-700 hover:bg-yellow-100 hover:text-yellow-600 rounded-lg transition">
                🔧 Ремонт
              </Link>
              <Link href="/discounts" className="block px-4 py-2 text-gray-700 hover:bg-yellow-100 hover:text-yellow-600 rounded-lg transition">
                🎁 Скидки
              </Link>
              <Link href="/contacts" className="block px-4 py-2 text-gray-700 hover:bg-yellow-100 hover:text-yellow-600 rounded-lg transition">
                📍 Контакты
              </Link>
              <a 
                href="https://wa.me/77011010194" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block px-4 py-2 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition text-center"
              >
                💬 WhatsApp: +7 701 101 01 94
              </a>
              <div className="px-4 py-2 text-xs text-gray-500 border-t pt-4">
                ☎️ +7 701 101 01 94<br />
                🕐 10:00 - 20:00 (без выходных)
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
};
