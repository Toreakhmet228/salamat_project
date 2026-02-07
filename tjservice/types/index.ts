// User
export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
}

// Category
export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon?: string;
  products_count: number;
}

// Product
export interface ProductImage {
  id: number;
  image: string;
  alt_text: string;
  is_main: boolean;
  order: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  price: string;
  discount_price?: string;
  current_price: string;
  discount_percent: number;
  brand: string;
  category_name: string;
  main_image?: string;
  is_available: boolean;
  stock_quantity: number;
  created_at: string;
}

export interface ProductDetail extends Product {
  images: ProductImage[];
  specs: Record<string, any>;
  updated_at: string;
}

// Repair
export interface RepairService {
  id: number;
  name: string;
  description: string;
  price?: number;
  price_note: string;
  icon?: string;
  is_active: boolean;
}

export interface RepairRequest {
  id?: number;
  name: string;
  phone: string;
  email?: string;
  device: string;
  problem: string;
  status?: string;
  status_display?: string;
  created_at?: string;
  updated_at?: string;
}

// Discount
export interface Discount {
  id: number;
  title: string;
  slug: string;
  description: string;
  percent: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
  products: Product[];
  created_at: string;
}

// API Response
export interface ApiResponse<T> {
  count?: number;
  next?: string;
  previous?: string;
  results?: T[];
}

// Pagination
export interface PaginationParams {
  page?: number;
  page_size?: number;
  search?: string;
  ordering?: string;
}

// Filters
export interface ProductFilters {
  price_min?: number;
  price_max?: number;
  brand?: string;
  category?: string;
  is_available?: boolean;
  has_discount?: boolean;
  search?: string;
  ordering?: string;
}
