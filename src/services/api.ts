import { MOCK_PRODUCTS, MOCK_COUPONS } from "./mockData";
import { Product, Coupon } from "@/types";

const DELAY = 500;

function wait(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export const api = {
  products: {
    getAll: async (): Promise<Product[]> => {
      await wait(DELAY);
      return MOCK_PRODUCTS;
    },
    getById: async (id: string): Promise<Product | undefined> => {
      await wait(DELAY);
      return MOCK_PRODUCTS.find(p => p.id === id);
    },
    getFeatured: async (): Promise<Product[]> => {
      await wait(DELAY);
      return MOCK_PRODUCTS.filter(p => p.featured);
    },
    getTrending: async (): Promise<Product[]> => {
      await wait(DELAY);
      return MOCK_PRODUCTS.filter(p => p.trending);
    }
  },
  coupons: {
    validate: async (code: string): Promise<Coupon | null> => {
      await wait(DELAY);
      const coupon = MOCK_COUPONS.find(c => c.code.toUpperCase() === code.toUpperCase());
      return coupon || null;
    }
  }
};
