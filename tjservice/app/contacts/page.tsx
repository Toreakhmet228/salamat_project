import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: 'Контакты JTService — Астана | Продажа, Скупка, Ремонт',
  description:
    'JTService — продажа, trade-in и ремонт мобильных устройств в Астане. Адрес: Ramazan 33. Гарантия до 1 года. Работаем с 10:00 до 20:00.',
  openGraph: {
    title: 'JTService — Астана: Продажа, Ремонт, Trade-In',
    description:
      'JTService — продажа и ремонт телефонов, ноутбуков и аксессуаров. Ramazan 33, Astana. +7 701 101 01 94',
    url: 'https://jtservice.kz/contacts',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "JTService",
  "description": "Продажа, Trade-In, Ремонт устройств — Ramazan 33, Astana",
  "telephone": "+77011010194",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Ramazan 33",
    "addressLocality": "Astana",
    "addressRegion": "Akmola",
    "postalCode": "101400",
    "addressCountry": "KZ"
  },
  "openingHours": "Mo-Su 10:00-20:00",
  "url": "https://jtservice.kz",
  "sameAs": [
    "https://www.instagram.com/jtservice.kz/",
    "https://t.me/jtservice_kz"
  ]
};

export default function ContactsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <section className="bg-blue-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-4">Контакты JTService — Астана</h1>
            <p className="text-lg text-blue-100">Продажа, Trade-In и профессиональный ремонт устройств</p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Свяжитесь с нами</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg">Адрес</h3>
                  <p className="text-gray-800 mt-1">Ramazan 33 “JT Service”, Astana, Akmola, 101400</p>
                </div>

                <div>
                  <h3 className="font-bold text-lg">Телефон / WhatsApp</h3>
                  <p className="text-blue-600 font-semibold mt-1">
                    <a href="tel:+77011010194">+7 701 101 01 94</a>
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg">График работы</h3>
                  <p className="text-gray-800 mt-1">Ежедневно: 10:00 — 20:00</p>
                </div>

                <div>
                  <h3 className="font-bold text-lg">Гарантия</h3>
                  <p className="text-gray-800 mt-1">Гарантия на работу до 1 года</p>
                </div>

                <div>
                  <h3 className="font-bold text-lg">Соцсети</h3>
                  <div className="flex gap-4 mt-2">
                    <a href="https://www.instagram.com/jtservice.kz/" className="text-blue-600 hover:underline">Instagram</a>
                    <a href="https://t.me/jtservice_kz" className="text-blue-600 hover:underline">Telegram</a>
                    <a href="https://wa.me/77011010194" className="text-blue-600 hover:underline">WhatsApp</a>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form className="space-y-4 mt-8">
                <label className="block">
                  <span className="text-gray-900">Ваше имя</span>
                  <input
                    type="text"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                    placeholder="Введите ваше имя"
                  />
                </label>
                <label className="block">
                  <span className="text-gray-900">Ваш email</span>
                  <input
                    type="email"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                    placeholder="Введите ваш email"
                  />
                </label>
                <label className="block">
                  <span className="text-gray-900">Ваше сообщение</span>
                  <textarea
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                    rows={4}
                    placeholder="Введите ваше сообщение"
                  ></textarea>
                </label>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                >
                  Отправить
                </button>
              </form>
            </div>

            {/* Map & Hours */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Как добраться</h2>

              <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <iframe
                  title="JTService Map"
                  width="100%"
                  height="300"
                  loading="lazy"
                  src="https://www.google.com/maps?q=Ramazan%2033%20Astana&output=embed"
                  className="rounded"
                />
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-bold text-lg text-gray-900 mb-4">Часто задаваемые вопросы</h3>
                <details className="group">
                  <summary className="font-semibold text-gray-700 cursor-pointer hover:text-blue-600">Как оставить заявку на ремонт?</summary>
                  <p className="text-gray-600 mt-2 text-sm">Заполните форму на странице ремонта или позвоните/напишите нам в WhatsApp.</p>
                </details>
              </div>
            </div>
          </div>
        </div>

        {/* JSON-LD для SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </main>
      <Footer />
    </>
  );
}
