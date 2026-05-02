import { create } from 'zustand';
import { Order, Product, User } from '@/types';
import { MOCK_ORDERS, MOCK_PRODUCTS, MOCK_USER, MOCK_ADMIN } from '@/services/mockData';

interface AdminState {
  orders: Order[];
  products: Product[];
  users: User[];
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  updateProductStock: (productId: string, stock: number) => void;
  deleteProduct: (productId: string) => void;
  addProduct: (product: Product) => void;
  updateProductStatus: (productId: string, updates: Partial<Product>) => void;
}

export const useAdminStore = create<AdminState>((set) => ({
  orders: MOCK_ORDERS,
  products: MOCK_PRODUCTS,
  users: [MOCK_USER, MOCK_ADMIN],
  updateOrderStatus: (orderId, status) => set((state) => ({
    orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o)
  })),
  updateProductStock: (productId, stock) => set((state) => ({
    products: state.products.map(p => p.id === productId ? { ...p, stock } : p)
  })),
  updateProductStatus: (productId, updates) => set((state) => ({
    products: state.products.map(p => p.id === productId ? { ...p, ...updates } : p)
  })),
  deleteProduct: (productId) => set((state) => ({
    products: state.products.filter(p => p.id !== productId)
  })),
  addProduct: (product) => set((state) => ({
    products: [...state.products, product]
  })),
}));
