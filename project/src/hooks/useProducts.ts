import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { Product, Category } from '../types';

interface UseProductsOptions {
  categorySlug?: string;
  featured?: boolean;
  search?: string;
  limit?: number;
}

export function useProducts(options: UseProductsOptions = {}) {
  const { categorySlug, featured, search, limit } = options;

  return useQuery<Product[]>({
    queryKey: ['products', categorySlug, featured, search, limit],
    queryFn: async () => {
      let query = supabase
        .from('products')
        .select('*, category:categories(*)')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (featured) {
        query = query.eq('is_featured', true);
      }

      if (categorySlug) {
        const { data: category } = await supabase
          .from('categories')
          .select('id')
          .eq('slug', categorySlug)
          .single();

        if (category) {
          query = query.eq('category_id', category.id);
        }
      }

      if (search) {
        query = query.or(`name.ilike.%${search}%,short_description.ilike.%${search}%`);
      }

      if (limit) {
        query = query.limit(limit);
      }

      const { data, error } = await query;

      if (error) throw error;
      return (data as Product[]) ?? [];
    },
  });
}

export function useProduct(slug: string) {
  return useQuery<Product | null>({
    queryKey: ['product', slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*, category:categories(*)')
        .eq('slug', slug)
        .eq('is_active', true)
        .single();

      if (error) {
        if (error.code === 'PGRST116') return null;
        throw error;
      }
      return data as Product;
    },
    enabled: !!slug,
  });
}

export function useCategories() {
  return useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      return (data as Category[]) ?? [];
    },
  });
}
