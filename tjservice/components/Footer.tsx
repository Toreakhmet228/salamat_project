'use client';

import Link from 'next/link';
import { FiMail as Mail, FiMessageCircle as MessageCircle } from 'react-icons/fi';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-slate-900 via-slate-900 to-black text-gray-300 py-16 mt-20 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">⚡</span>
              <h3 className="text-2xl font-bold text-white">JTService</h3>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Лучший сервис по продаже, ремонту и обмену электроники в Астане. Гарантия качества на все работы!
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-4 flex items-center space-x-2">
              <span className="text-lg">📍</span>
              <span>Адрес</span>
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              ул. Рамазана, 33<br />
              Астана, Казахстан<br />
              Рядом с ТЦ "Ак Акан"
            </p>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-bold mb-4 flex items-center space-x-2">
              <span className="text-lg">🕐</span>
              <span>Режим работы</span>
            </h4>
            <ul className="space-y-1 text-sm text-gray-400">
              <li>Пн-Вс: 10:00 - 20:00</li>
              <li className="text-yellow-400 font-semibold">Без выходных!</li>
              <li className="text-xs mt-2 text-gray-500">Перерывов нет</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 flex items-center space-x-2">
              <span className="text-lg">☎️</span>
              <span>Контакты</span>
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:+77011010194" className="text-gray-400 hover:text-yellow-400 transition flex items-center space-x-2">
                  <span>+7 701 101 01 94</span>
                  <span className="text-xs bg-green-900 px-2 py-1 rounded">WhatsApp</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@jtservice.kz" className="text-gray-400 hover:text-yellow-400 transition flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>info@jtservice.kz</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-bold mb-4">Следите за нами</h4>
            <div className="space-y-2">
              <a href="https://instagram.com/jtservice.kz" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition flex items-center space-x-2 text-sm">
                <span className="text-lg">📷</span>
                <span>@jtservice.kz</span>
              </a>
              <a href="https://t.me/jtservice_kz" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition flex items-center space-x-2 text-sm">
                <MessageCircle className="w-5 h-5" />
                <span>Telegram</span>
              </a>
              <a href="https://wa.me/77011010194" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition flex items-center space-x-2 text-sm">
                <MessageCircle className="w-5 h-5 text-green-400" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            © {currentYear} JTService. Все права защищены.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-gray-500">
            <Link href="/contacts" className="hover:text-yellow-400 transition">О компании</Link>
            <a href="#" className="hover:text-yellow-400 transition">Политика конфиденциальности</a>
            <a href="#" className="hover:text-yellow-400 transition">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
