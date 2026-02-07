import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JTService - Продажа и ремонт техники",
  description: "Купить электронику по лучшим ценам. Профессиональный ремонт техники. Доставка и гарантия.",
  keywords: "техника, электроника, ремонт, телефоны, ноутбуки, аксессуары, Астана, Казахстан",
  viewport: "width=device-width, initial-scale=1",
  openGraph: {
    title: 'JTService — Продажа и ремонт техники',
    description: 'Продажа, Trade-In и ремонт телефонов, ноутбуков и аксессуаров. Ramazan 33, Astana.',
    url: 'https://jtservice.kz',
    siteName: 'JTService',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  );
}
