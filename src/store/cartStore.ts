import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, Coupon } from '@/types';

interface CartState {
  items: CartItem[];
  coupon: Coupon | null;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (coupon: Coupon | null) => void;
  getTotals: () => { subtotal: number; discount: number; total: number; shipping: number };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      addItem: (product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(item => item.product.id === product.id);
          if (existingItem) {
            return {
              items: state.items.map(item =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          return { items: [...state.items, { product, quantity }] };
        });
      },
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter(item => item.product.id !== productId),
        }));
      },
      updateQuantity: (productId, quantity) => {
        set((state) => ({
          items: state.items.map(item =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },
      clearCart: () => set({ items: [], coupon: null }),
      applyCoupon: (coupon) => set({ coupon }),
      getTotals: () => {
        const { items, coupon } = get();
        const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
        
        let discount = 0;
        if (coupon) {
          if (coupon.minPurchase && subtotal < coupon.minPurchase) {
             discount = 0; // Does not qualify
          } else if (coupon.discountType === 'percentage') {
            discount = subtotal * (coupon.discountValue / 100);
          } else if (coupon.discountType === 'fixed') {
            discount = coupon.discountValue;
          }
        }
        
        const shipping = subtotal > 100 ? 0 : 15; // Free shipping over 100
        const total = Math.max(0, subtotal - discount) + shipping;
        
        return { subtotal, discount, total, shipping };
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
