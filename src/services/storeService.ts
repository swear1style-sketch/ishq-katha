import { CATEGORIES, KURTI_CATALOG, type CategoryId, type CategoryMeta, type KurtiProduct } from '../data/catalog';

/**
 * Store service abstraction so the frontend can seamlessly connect
 * to a REST/Supabase backend in Phase 2 without refactoring UI components.
 */
export const storeService = {
  getCategories(): CategoryMeta[] {
    return CATEGORIES;
  },

  getProducts(categoryId?: CategoryId | 'all'): KurtiProduct[] {
    if (!categoryId || categoryId === 'all') {
      return KURTI_CATALOG;
    }
    return KURTI_CATALOG.filter((item) => item.categoryId === categoryId);
  },

  getProductById(id: string): KurtiProduct | undefined {
    return KURTI_CATALOG.find((item) => item.id === id);
  },

  formatInr(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  },
};
