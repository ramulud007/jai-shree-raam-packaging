import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Package } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import ProductCard from '../components/products/ProductCard';
import Spinner from '../components/ui/Spinner';
import { useProducts, useCategories } from '../hooks/useProducts';

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const { data: categories } = useCategories();
  const {
    data: products,
    isLoading,
    error,
  } = useProducts({
    categorySlug: selectedCategory || undefined,
    search: debouncedSearch || undefined,
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    clearTimeout((window as unknown as { searchTimeout: ReturnType<typeof setTimeout> }).searchTimeout);
    (window as unknown as { searchTimeout: ReturnType<typeof setTimeout> }).searchTimeout = setTimeout(() => {
      setDebouncedSearch(val);
    }, 400);
  };

  return (
    <>
      <PageHeader
        title="Product Catalog"
        subtitle="Browse our complete range of premium packaging solutions crafted for every industry."
        backgroundImage="https://images.pexels.com/photos/5632397/pexels-photo-5632397.jpeg"
      />

      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="input-field pl-10 w-full"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
              <button
                onClick={() => setSelectedCategory('')}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  selectedCategory === ''
                    ? 'bg-gold-500 text-black border-gold-500'
                    : 'border-gold-700/40 text-gray-300 hover:border-gold-500/60 hover:text-gold-400'
                }`}
              >
                All
              </button>
              {categories?.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    selectedCategory === cat.slug
                      ? 'bg-gold-500 text-black border-gold-500'
                      : 'border-gold-700/40 text-gray-300 hover:border-gold-500/60 hover:text-gold-400'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="flex justify-center py-20">
              <Spinner size="lg" />
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="text-center py-20">
              <p className="text-crimson-400">Failed to load products. Please try again.</p>
            </div>
          )}

          {/* Products Grid */}
          {!isLoading && products && products.length > 0 && (
            <>
              <p className="text-gray-500 text-sm mb-6">
                Showing {products.length} product{products.length !== 1 ? 's' : ''}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </>
          )}

          {/* Empty State */}
          {!isLoading && (!products || products.length === 0) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mx-auto mb-4">
                <Package size={28} className="text-gray-600" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">No products found</h3>
              <p className="text-gray-500 mb-6">
                {debouncedSearch
                  ? `No products match "${debouncedSearch}"`
                  : 'No products available in this category yet.'}
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('');
                  setSearchQuery('');
                  setDebouncedSearch('');
                }}
                className="btn-outline-gold text-sm"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
