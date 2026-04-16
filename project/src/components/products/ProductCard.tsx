import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import type { Product } from '../../types';
import { useCart } from '../../contexts/CartContext';
import { formatCurrency, truncate } from '../../lib/utils';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const imageUrl = product.images?.[0] ?? null;

  const handleAddToCart = () => {
    addItem(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="card-luxury group flex flex-col overflow-hidden"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3] bg-gray-800">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <span className="text-gray-600 text-sm">No Image</span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.is_featured && (
            <span className="badge-gold flex items-center gap-1">
              <Star size={10} className="fill-current" /> Featured
            </span>
          )}
          {product.category && (
            <span className="bg-black/60 text-gold-300 text-xs px-2 py-0.5 rounded-full">
              {product.category.name}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <h3 className="font-semibold text-white text-base mb-1 leading-tight">
          {product.name}
        </h3>
        {product.short_description && (
          <p className="text-gray-400 text-sm mb-3 flex-1">
            {truncate(product.short_description, 80)}
          </p>
        )}

        {/* Price */}
        <div className="flex items-end gap-1 mb-4">
          {product.price ? (
            <>
              <span className="text-gold-400 font-bold text-lg">
                {formatCurrency(product.price)}
              </span>
              {product.price_unit && (
                <span className="text-gray-500 text-xs mb-0.5">/ {product.price_unit}</span>
              )}
            </>
          ) : (
            <span className="text-gold-400 font-medium text-sm">Price on request</span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 btn-gold text-xs py-2 flex items-center justify-center gap-1.5"
          >
            <ShoppingCart size={14} />
            Add to Cart
          </button>
          <Link
            to={`/products/${product.slug}`}
            className="btn-outline-gold text-xs py-2 px-3 flex items-center gap-1.5"
          >
            <Eye size={14} />
            View
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
