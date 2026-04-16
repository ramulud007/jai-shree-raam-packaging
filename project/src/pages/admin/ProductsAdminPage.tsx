import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, CreditCard as Edit, Trash2, X, Star } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { supabase } from '../../lib/supabase';
import { formatCurrency } from '../../lib/utils';
import type { Product, Category } from '../../types';
import Spinner from '../../components/ui/Spinner';

interface ProductFormData {
  name: string;
  slug: string;
  category_id: string;
  short_description: string;
  description: string;
  price: string;
  price_unit: string;
  material: string;
  features: string;
  images: string;
  is_featured: boolean;
  is_active: boolean;
}

function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function ProductModal({
  product,
  categories,
  onClose,
  onSaved,
}: {
  product: Product | null;
  categories: Category[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProductFormData>({
    defaultValues: product
      ? {
          name: product.name,
          slug: product.slug,
          category_id: product.category_id ?? '',
          short_description: product.short_description ?? '',
          description: product.description ?? '',
          price: product.price?.toString() ?? '',
          price_unit: product.price_unit ?? '',
          material: product.material ?? '',
          features: product.features?.join(', ') ?? '',
          images: product.images?.join(', ') ?? '',
          is_featured: product.is_featured,
          is_active: product.is_active,
        }
      : {
          is_featured: false,
          is_active: true,
        },
  });

  const [saving, setSaving] = useState(false);

  const onSubmit = async (data: ProductFormData) => {
    setSaving(true);
    try {
      const payload = {
        name: data.name,
        slug: data.slug || slugify(data.name),
        category_id: data.category_id || null,
        short_description: data.short_description || null,
        description: data.description || null,
        price: data.price ? parseFloat(data.price) : null,
        price_unit: data.price_unit || null,
        material: data.material || null,
        features: data.features
          ? data.features
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        images: data.images
          ? data.images
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        is_featured: data.is_featured,
        is_active: data.is_active,
      };

      if (product) {
        const { error } = await supabase.from('products').update(payload).eq('id', product.id);
        if (error) throw error;
        toast.success('Product updated successfully!');
      } else {
        const { error } = await supabase.from('products').insert(payload);
        if (error) throw error;
        toast.success('Product created successfully!');
      }
      onSaved();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to save product';
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-start justify-center overflow-y-auto py-8 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-2xl rounded-2xl border border-gold-800/30 overflow-hidden"
        style={{ backgroundColor: '#1a1a1a' }}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gold-800/20">
          <h2 className="text-white font-semibold">
            {product ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-gray-400 text-sm mb-1 block">
                Product Name <span className="text-crimson-400">*</span>
              </label>
              <input
                {...register('name', { required: 'Name is required' })}
                className="input-field w-full"
                placeholder="Premium Gift Box"
                onChange={(e) => {
                  const val = e.target.value;
                  setValue('name', val);
                  if (!product) setValue('slug', slugify(val));
                }}
              />
              {errors.name && (
                <p className="text-crimson-400 text-xs mt-1">{errors.name.message}</p>
              )}
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-1 block">Slug</label>
              <input {...register('slug')} className="input-field w-full" placeholder="premium-gift-box" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-gray-400 text-sm mb-1 block">Category</label>
              <select {...register('category_id')} className="input-field w-full">
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-1 block">Material</label>
              <input
                {...register('material')}
                className="input-field w-full"
                placeholder="Rigid Board, Kraft Paper..."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-gray-400 text-sm mb-1 block">Price</label>
              <input
                {...register('price')}
                type="number"
                step="0.01"
                className="input-field w-full"
                placeholder="99.00"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-1 block">Price Unit</label>
              <input
                {...register('price_unit')}
                className="input-field w-full"
                placeholder="piece, box, kg..."
              />
            </div>
          </div>

          <div>
            <label className="text-gray-400 text-sm mb-1 block">Short Description</label>
            <input
              {...register('short_description')}
              className="input-field w-full"
              placeholder="Brief product description..."
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm mb-1 block">Full Description</label>
            <textarea
              {...register('description')}
              rows={4}
              className="input-field w-full resize-none"
              placeholder="Detailed product description..."
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm mb-1 block">
              Features (comma-separated)
            </label>
            <input
              {...register('features')}
              className="input-field w-full"
              placeholder="Custom logo, Food-safe material, Eco-friendly"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm mb-1 block">
              Image URLs (comma-separated)
            </label>
            <textarea
              {...register('images')}
              rows={2}
              className="input-field w-full resize-none"
              placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg"
            />
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                {...register('is_featured')}
                type="checkbox"
                className="w-4 h-4 accent-gold-500"
              />
              <span className="text-gray-300 text-sm">Featured Product</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                {...register('is_active')}
                type="checkbox"
                className="w-4 h-4 accent-gold-500"
              />
              <span className="text-gray-300 text-sm">Active (visible)</span>
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="btn-gold flex-1 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {saving ? 'Saving...' : product ? 'Update Product' : 'Add Product'}
            </button>
            <button type="button" onClick={onClose} className="btn-outline-gold">
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default function ProductsAdminPage() {
  const queryClient = useQueryClient();
  const [editProduct, setEditProduct] = useState<Product | null | undefined>(undefined); // undefined = closed
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ['admin-products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*, category:categories(*)')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return (data as Product[]) ?? [];
    },
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await supabase.from('categories').select('*').order('sort_order');
      return (data as Category[]) ?? [];
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      toast.success('Product deleted');
      setDeleteId(null);
    },
    onError: () => {
      toast.error('Failed to delete product');
    },
  });

  const handleSaved = () => {
    queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    setEditProduct(undefined);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif font-bold text-white mb-1">Products</h1>
          <p className="text-gray-500 text-sm">Manage your product catalog</p>
        </div>
        <button
          onClick={() => setEditProduct(null)}
          className="btn-gold flex items-center gap-2 text-sm"
        >
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="rounded-xl border border-gold-800/20 overflow-hidden" style={{ backgroundColor: '#1a1a1a' }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gold-800/20">
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">
                    Product
                  </th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3 hidden md:table-cell">
                    Category
                  </th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3 hidden sm:table-cell">
                    Price
                  </th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">
                    Status
                  </th>
                  <th className="text-right text-xs text-gray-500 uppercase tracking-wider px-5 py-3">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {products?.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center text-gray-600 py-10">
                      No products yet. Add your first product!
                    </td>
                  </tr>
                )}
                {products?.map((product) => (
                  <tr key={product.id} className="hover:bg-white/3 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-800 flex-shrink-0">
                          {product.images?.[0] ? (
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                              }}
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                              <span className="text-gray-500 text-xs">No img</span>
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium flex items-center gap-1">
                            {product.name}
                            {product.is_featured && (
                              <Star size={12} className="text-gold-400 fill-gold-400" />
                            )}
                          </p>
                          <p className="text-gray-600 text-xs">{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 hidden md:table-cell">
                      <span className="text-gray-400 text-sm">
                        {product.category?.name ?? '-'}
                      </span>
                    </td>
                    <td className="px-5 py-3 hidden sm:table-cell">
                      <span className="text-gold-400 text-sm">
                        {product.price ? formatCurrency(product.price) : '-'}
                        {product.price_unit && (
                          <span className="text-gray-600">/{product.price_unit}</span>
                        )}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5">
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${
                            product.is_active ? 'bg-green-400' : 'bg-gray-600'
                          }`}
                        />
                        <span className="text-xs text-gray-400">
                          {product.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setEditProduct(product)}
                          className="p-1.5 text-gray-400 hover:text-gold-400 transition-colors"
                        >
                          <Edit size={15} />
                        </button>
                        <button
                          onClick={() => setDeleteId(product.id)}
                          className="p-1.5 text-gray-400 hover:text-crimson-400 transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Product Modal */}
      <AnimatePresence>
        {editProduct !== undefined && (
          <ProductModal
            product={editProduct}
            categories={categories ?? []}
            onClose={() => setEditProduct(undefined)}
            onSaved={handleSaved}
          />
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteId && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm rounded-2xl border border-gold-800/30 p-6"
              style={{ backgroundColor: '#1a1a1a' }}
            >
              <h3 className="text-white font-semibold text-lg mb-2">Delete Product</h3>
              <p className="text-gray-400 text-sm mb-6">
                Are you sure you want to delete this product? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => deleteMutation.mutate(deleteId)}
                  disabled={deleteMutation.isPending}
                  className="flex-1 bg-crimson-800 hover:bg-crimson-700 text-white text-sm font-medium py-2 rounded-lg transition-colors disabled:opacity-60"
                >
                  {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
                </button>
                <button
                  onClick={() => setDeleteId(null)}
                  className="flex-1 btn-outline-gold text-sm"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
