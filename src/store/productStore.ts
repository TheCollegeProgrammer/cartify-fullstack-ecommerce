import { create } from 'zustand';
import { Product } from '@/types';
import { api } from '@/services/api';

interface ProductState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  isLoading: false,
  error: null,
  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    try {
      const products = await api.products.getAll();
      set({ products, isLoading: false });
    } catch {
      set({ error: 'Failed to fetch products', isLoading: false });
    }
  },
}));
