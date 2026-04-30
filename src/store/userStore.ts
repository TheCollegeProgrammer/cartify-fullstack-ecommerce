import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Order } from '@/types';
import { MOCK_USER, MOCK_ORDERS } from '@/services/mockData';

interface UserState {
  user: User | null;
  wishlist: string[]; // array of product IDs
  orders: Order[];
  recentlyViewed: string[]; // array of product IDs
  login: (email: string) => void;
  logout: () => void;
  toggleWishlist: (productId: string) => void;
  addRecentlyViewed: (productId: string) => void;
  addOrder: (order: Order) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      wishlist: [],
      recentlyViewed: [],
      orders: MOCK_ORDERS,
      login: (email) => {
        // Mock login
        if (email.includes('admin')) {
          set({ user: { id: 'a1', name: 'Admin User', email, role: 'admin' } });
        } else {
          set({ user: { ...MOCK_USER, email } });
        }
      },
      logout: () => set({ user: null }),
      toggleWishlist: (productId) => set((state) => {
        const isWished = state.wishlist.includes(productId);
        return {
          wishlist: isWished
            ? state.wishlist.filter(id => id !== productId)
            : [...state.wishlist, productId]
        };
      }),
      addRecentlyViewed: (productId) => set((state) => {
        const filtered = state.recentlyViewed.filter(id => id !== productId);
        return {
          recentlyViewed: [productId, ...filtered].slice(0, 10) // keep last 10
        };
      }),
      addOrder: (order) => set((state) => ({
        orders: [order, ...state.orders]
      })),
    }),
    {
      name: 'user-storage',
    }
  )
);
