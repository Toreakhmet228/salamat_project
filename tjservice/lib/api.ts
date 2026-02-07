import apiClient from './api-client';
import {
  Product,
  ProductDetail,
  Category,
  RepairService,
  RepairRequest,
  Discount,
  ApiResponse,
  ProductFilters,
} from '@/types';

// ========================================
// Products API
// ========================================

export const productsAPI = {
  getAll: async (filters?: ProductFilters, page: number = 1) => {
    const params = new URLSearchParams();
    if (page) params.append('page', page.toString());
    if (filters?.price_min) params.append('price_min', filters.price_min.toString());
    if (filters?.price_max) params.append('price_max', filters.price_max.toString());
    if (filters?.brand) params.append('brand', filters.brand);
    if (filters?.category) params.append('category', filters.category);
    if (filters?.is_available !== undefined) params.append('is_available', filters.is_available.toString());
    if (filters?.has_discount !== undefined) params.append('has_discount', filters.has_discount.toString());
    if (filters?.search) params.append('search', filters.search);
    if (filters?.ordering) params.append('ordering', filters.ordering);

    const { data } = await apiClient.get<ApiResponse<Product>>('/products/', { params });
    return data;
  },

  getBySlug: async (slug: string): Promise<ProductDetail> => {
    const { data } = await apiClient.get<ProductDetail>(`/products/${slug}/`);
    return data;
  },

  getFeatured: async () => {
    const { data } = await apiClient.get<Product[]>('/products/featured/');
    return data;
  },

  getOnSale: async () => {
    const { data } = await apiClient.get<Product[]>('/products/on_sale/');
    return data;
  },

  getRelated: async (slug: string) => {
    const { data } = await apiClient.get<Product[]>(`/products/${slug}/related/`);
    return data;
  },
};

// ========================================
// Categories API
// ========================================

export const categoriesAPI = {
  getAll: async () => {
    const { data } = await apiClient.get<Category[]>('/categories/');
    return data;
  },

  getBySlug: async (slug: string) => {
    const { data } = await apiClient.get<Category>(`/categories/${slug}/`);
    return data;
  },

  getFeatured: async () => {
    const { data } = await apiClient.get<Category[]>('/categories/featured/');
    return data;
  },
};

// ========================================
// Repair Services API
// ========================================

export const repairAPI = {
  getServices: async () => {
    const { data } = await apiClient.get<RepairService[]>('/repair-services/');
    return data;
  },

  createRequest: async (request: RepairRequest) => {
    const { data } = await apiClient.post<RepairRequest>('/repair-requests/', request);
    return data;
  },

  getStatuses: async () => {
    const { data } = await apiClient.get<
      Array<{ value: string; label: string }>
    >('/repair-requests/statuses/');
    return data;
  },
};

// ========================================
// Discounts API
// ========================================

export const discountsAPI = {
  getAll: async () => {
    const { data } = await apiClient.get<Discount[]>('/discounts/');
    return data;
  },

  getBySlug: async (slug: string) => {
    const { data } = await apiClient.get<Discount>(`/discounts/${slug}/`);
    return data;
  },

  getActive: async () => {
    const { data } = await apiClient.get<Discount[]>('/discounts/active/');
    return data;
  },
};

// ========================================
// Search API
// ========================================

export const searchAPI = {
  search: async (query: string, page: number = 1) => {
    const { data } = await apiClient.get<ApiResponse<Product>>('/search/', {
      params: { search: query, page },
    });
    return data;
  },
};

// ========================================
// Auth API
// ========================================

export const authAPI = {
  register: async (email: string, username: string, password: string) => {
    const { data } = await apiClient.post('/auth/register/', {
      email,
      username,
      password,
      password2: password,
    });
    return data;
  },

  login: async (username: string, password: string) => {
    const { data } = await apiClient.post<{
      access: string;
      refresh: string;
    }>('/auth/token/', { username, password });
    return data;
  },

  refreshToken: async (refresh: string) => {
    const { data } = await apiClient.post<{ access: string }>('/auth/token/refresh/', {
      refresh,
    });
    return data;
  },

  getProfile: async () => {
    const { data } = await apiClient.get('/auth/profile/');
    return data;
  },

  updateProfile: async (profileData: any) => {
    const { data } = await apiClient.patch('/auth/profile/', profileData);
    return data;
  },
};
