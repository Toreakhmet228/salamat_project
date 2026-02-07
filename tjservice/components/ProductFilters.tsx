'use client';

import { ProductFilters } from '@/types';
import { useState } from 'react';

interface ProductFiltersProps {
  filters: ProductFilters;
  onFilterChange: (filters: ProductFilters) => void;
  brands: string[];
  priceRange: { min: number; max: number };
}

export const ProductFiltersComponent: React.FC<ProductFiltersProps> = ({
  filters,
  onFilterChange,
  brands,
  priceRange,
}) => {
  const [showFilters, setShowFilters] = useState(false);

  const handlePriceChange = (field: 'price_min' | 'price_max', value: number) => {
    onFilterChange({ ...filters, [field]: value });
  };

  const handleBrandChange = (brand: string) => {
    onFilterChange({
      ...filters,
      brand: filters.brand === brand ? undefined : brand,
    });
  };

  const handleDiscountChange = () => {
    onFilterChange({
      ...filters,
      has_discount: !filters.has_discount,
    });
  };

  const handleAvailabilityChange = () => {
    onFilterChange({
      ...filters,
      is_available: filters.is_available !== false ? false : undefined,
    });
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filters, category: e.target.value });
  };

  const handlePriceRangeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [min, max] = e.target.value.split('-').map(Number);
    onFilterChange({ ...filters, price_min: min, price_max: max });
  };

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="md:hidden w-full mb-4 bg-blue-600 text-white py-2 rounded-lg font-semibold"
        onClick={() => setShowFilters(!showFilters)}
      >
        {showFilters ? 'Скрыть фильтры' : 'Показать фильтры'}
      </button>

      {/* Filters */}
      <div className={`${showFilters ? 'block' : 'hidden'} md:block bg-white p-4 rounded-lg shadow-sm`}>
        {/* Price Range */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3">Цена</h3>
          <div className="space-y-2">
            <input
              type="number"
              placeholder="От"
              value={filters.price_min || ''}
              onChange={(e) => handlePriceChange('price_min', Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
            <input
              type="number"
              placeholder="До"
              value={filters.price_max || ''}
              onChange={(e) => handlePriceChange('price_max', Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>

        {/* Brands */}
        {brands.length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-3">Бренды</h3>
            <div className="space-y-2">
              {brands.map((brand) => (
                <label key={brand} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.brand === brand}
                    onChange={() => handleBrandChange(brand)}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="ml-2 text-gray-700">{brand}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Categories */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3">Категории</h3>
          <div className="mb-4">
            <select
              onChange={handleCategoryChange}
              value={filters.category}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="">Все категории</option>
              <option value="electronics">Электроника</option>
              <option value="appliances">Бытовая техника</option>
              <option value="furniture">Мебель</option>
            </select>
          </div>
        </div>

        {/* Price Range Filter */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3">Ценовой диапазон</h3>
          <div className="mb-4">
            <select
              onChange={handlePriceRangeChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="0-1000">Все цены</option>
              <option value="0-100">До 100</option>
              <option value="100-500">От 100 до 500</option>
              <option value="500-1000">От 500 до 1000</option>
            </select>
          </div>
        </div>

        {/* Discount */}
        <div className="mb-6">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={filters.has_discount || false}
              onChange={handleDiscountChange}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="ml-2 text-gray-700 font-semibold">Только скидки</span>
          </label>
        </div>

        {/* Availability */}
        <div className="mb-6">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={filters.is_available === false}
              onChange={handleAvailabilityChange}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="ml-2 text-gray-700 font-semibold">Только в наличии</span>
          </label>
        </div>

        {/* Clear Filters */}
        <button
          onClick={() => onFilterChange({})}
          className="w-full py-2 text-blue-600 hover:text-blue-700 font-semibold"
        >
          Сбросить фильтры
        </button>
      </div>
    </>
  );
};
