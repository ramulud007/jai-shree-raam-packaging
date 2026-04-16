import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts';
import ProductCard from '../products/ProductCard';
import Spinner from '../ui/Spinner';

export default function FeaturedProducts() {
  const { data: products, isLoading } = useProducts({ featured: true, limit: 6 });

  return (
    <section className="section-padding bg-gradient-to-b from-dark to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold-500 text-xs tracking-widest uppercase font-medium mb-3">
              Handpicked For You
            </p>
            <h2 className="section-title">Featured Products</h2>
            <div className="gold-divider mx-auto mt-4 mb-4 w-24" />
            <p className="section-subtitle max-w-2xl mx-auto">
              Explore our most popular packaging products loved by clients across industries.
            </p>
          </motion.div>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        )}

        {/* Products - Mobile: Horizontal scroll, Desktop: Grid */}
        {!isLoading && products && products.length > 0 && (
          <>
            {/* Mobile horizontal scroll */}
            <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-4 lg:hidden">
              {products.map((product) => (
                <div key={product.id} className="flex-shrink-0 w-72">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {/* Desktop grid */}
            <div className="hidden lg:grid grid-cols-3 gap-6">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* Empty state */}
        {!isLoading && (!products || products.length === 0) && (
          <div className="text-center py-16">
            <p className="text-gray-500">No featured products available at the moment.</p>
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/products"
            className="btn-gold inline-flex items-center gap-2 text-base px-8 py-3"
          >
            View All Products <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
