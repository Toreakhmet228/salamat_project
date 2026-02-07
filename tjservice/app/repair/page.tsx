'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { repairAPI } from '@/lib/api';
import { RepairService, RepairRequest } from '@/types';
import { Check, Clock, Zap, Wrench } from 'lucide-react';

export default function RepairPage() {
  const [services, setServices] = useState<RepairService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Form state
  const [formData, setFormData] = useState<RepairRequest>({
    name: '',
    phone: '',
    email: '',
    device: '',
    problem: '',
  });

  useEffect(() => {
    const loadServices = async () => {
      try {
        const data = await repairAPI.getServices();
        setServices(data);
      } catch (err) {
        setError('Failed to load repair services');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadServices();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await repairAPI.createRequest(formData);
      setSuccess(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        device: '',
        problem: '',
      });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      alert('Ошибка при отправке заявки');
      console.error(err);
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex items-center gap-4 mb-4 text-blue-300">
              <Wrench className="w-8 h-8" />
              <span className="text-lg font-semibold">Профессиональный ремонт</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-blue-300 to-blue-400 bg-clip-text text-transparent">
              Ремонт любой техники
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl">
              Опытные мастера, оригинальные запчасти и 1 год гарантии на все работы!
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Services Grid */}
          {!loading && services.length > 0 && (
            <div className="mb-16">
              <div className="mb-12">
                <h2 className="text-5xl font-black text-slate-900 mb-4">🔧 Наши услуги</h2>
                <p className="text-gray-600 text-lg">Полный спектр услуг по ремонту и техническому обслуживанию</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {services.map((service) => (
                  <div key={service.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105">
                    <div className="h-40 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                      {service.icon ? service.icon : '🔧'}
                    </div>
                    <div className="p-8">
                      <h3 className="font-bold text-2xl mb-3 text-slate-900">{service.name}</h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                      {service.price ? (
                        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl">
                          <p className="text-sm text-gray-600">Стоимость услуги</p>
                          <p className="text-3xl font-black text-blue-600">от {service.price}₽</p>
                        </div>
                      ) : (
                        <p className="text-gray-500 font-semibold text-center p-3 bg-gray-50 rounded-xl">{service.price_note || 'По запросу'}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Why Choose Us */}
          <section className="mb-16 py-12">
            <h2 className="text-5xl font-black text-slate-900 mb-12 text-center">Почему выбирают нас?</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-4 text-2xl">
                  ⚡
                </div>
                <h3 className="font-bold text-xl mb-2 text-slate-900">Быстро</h3>
                <p className="text-gray-600">Обычно ремонт готов за 1-2 дня</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-500 rounded-xl flex items-center justify-center mx-auto mb-4 text-2xl">
                  ✅
                </div>
                <h3 className="font-bold text-xl mb-2 text-slate-900">Надежно</h3>
                <p className="text-gray-600">1 год гарантии на работы</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4 text-2xl">
                  💎
                </div>
                <h3 className="font-bold text-xl mb-2 text-slate-900">Качество</h3>
                <p className="text-gray-600">Только оригинальные запчасти</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-4 text-2xl">
                  🎯
                </div>
                <h3 className="font-bold text-xl mb-2 text-slate-900">Профи</h3>
                <p className="text-gray-600">Опытные мастера с 5+ лет</p>
              </div>
            </div>
          </section>

          {/* Form Section */}
          <section className="grid md:grid-cols-2 gap-12 mt-16 mb-16">
            {/* Info */}
            <div>
              <h2 className="text-4xl font-black text-slate-900 mb-8">📋 Как это работает?</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 text-white rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-lg">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-slate-900 mb-1">Оставьте заявку</h4>
                    <p className="text-gray-600">Заполните форму с информацией о вашем устройстве и проблеме</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 text-white rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-lg">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-slate-900 mb-1">Мы свяжемся с вами</h4>
                    <p className="text-gray-600">Мастер позвонит в течение часа и обсудит детали</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 text-white rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-lg">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-slate-900 mb-1">Приносите устройство</h4>
                    <p className="text-gray-600">Привезите устройство к нам на диагностику и оценку</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-500 text-white rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-lg">
                    4
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-slate-900 mb-1">Получайте результат</h4>
                    <p className="text-gray-600">Забирайте отремонтированное устройство с гарантией</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200">
                <p className="text-sm text-gray-700 mb-3">
                  <span className="font-bold text-blue-600">📞 Телефон мастерской:</span>
                </p>
                <a href="tel:+77011010194" className="text-2xl font-black text-blue-600 hover:text-blue-700 transition">
                  +7 701 101 01 94
                </a>
                <p className="text-xs text-gray-600 mt-2">Можно звонить и писать в WhatsApp!</p>
              </div>
            </div>

            {/* Form */}
            <div>
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white p-8 rounded-2xl shadow-2xl">
                <h3 className="text-2xl font-black mb-6">Оставьте заявку</h3>
                
                {success && (
                  <div className="mb-6 bg-green-500/20 border border-green-400 text-green-300 px-6 py-4 rounded-xl font-semibold flex items-center gap-2">
                    <Check className="w-5 h-5" />
                    ✓ Заявка отправлена! Мы свяжемся в течение часа.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-gray-200 font-semibold mb-2 text-sm">Ваше имя *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-slate-600 bg-slate-700 text-white rounded-lg focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition"
                      placeholder="Иван Иванов"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-200 font-semibold mb-2 text-sm">Номер телефона *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-slate-600 bg-slate-700 text-white rounded-lg focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition"
                      placeholder="+7 (701) 101-01-94"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-200 font-semibold mb-2 text-sm">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-slate-600 bg-slate-700 text-white rounded-lg focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition"
                      placeholder="mail@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-200 font-semibold mb-2 text-sm">Модель устройства *</label>
                    <input
                      type="text"
                      name="device"
                      value={formData.device}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-slate-600 bg-slate-700 text-white rounded-lg focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition"
                      placeholder="iPhone 14 Pro, MacBook Pro 16"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-200 font-semibold mb-2 text-sm">Описание проблемы *</label>
                    <textarea
                      name="problem"
                      value={formData.problem}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-slate-600 bg-slate-700 text-white rounded-lg focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition resize-none"
                      placeholder="Опишите проблему... например: экран не работает, не включается и т.д."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:shadow-lg hover:shadow-yellow-400/50 text-slate-900 font-bold py-4 rounded-xl transition transform hover:scale-105 text-lg flex items-center justify-center gap-2"
                  >
                    <Wrench className="w-5 h-5" />
                    Оставить заявку
                  </button>

                  <p className="text-xs text-gray-400 text-center">
                    Нажимая кнопку, вы согласны на обработку персональных данных
                  </p>
                </form>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
