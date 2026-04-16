import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, MessageCircle, Star, ChevronLeft, CircleCheck as CheckCircle, Minus, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../contexts/CartContext';
import { supabase } from '../lib/supabase';
import { formatCurrency, generateWhatsAppUrl, formatDate } from '../lib/utils';
import type { Review } from '../types';
import Spinner from '../components/ui/Spinner';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const WHATSAPP_NUMBER = '+919876543210';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading } = useProduct(slug ?? '');
  const { addItem } = useCart();
  const queryClient = useQueryClient();

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [customInstructions, setCustomInstructions] = useState('');

  // Review form state
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  // Fetch reviews
  const { data: reviews } = useQuery<Review[]>({
    queryKey: ['reviews', product?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('product_id', product!.id)
        .eq('is_approved', true)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data as Review[];
    },
    enabled: !!product?.id,
  });

  // Submit review
  const submitReview = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('reviews').insert({
        product_id: product!.id,
        customer_name: reviewName,
        rating: reviewRating,
        comment: reviewComment,
        is_approved: false,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success('Review submitted! It will appear after approval.');
      setReviewName('');
      setReviewRating(5);
      setReviewComment('');
      queryClient.invalidateQueries({ queryKey: ['reviews', product?.id] });
    },
    onError: () => {
      toast.error('Failed to submit review. Please try again.');
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark pt-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-dark pt-20">
        <h2 className="text-white text-2xl font-serif mb-4">Product Not Found</h2>
        <Link to="/products" className="btn-gold">
          Back to Products
        </Link>
      </div>
    );
  }

  const images = product.images?.length > 0 ? product.images : [];
  const currentImage = images[activeImage];

  const handleAddToCart = () => {
    addItem(product, quantity, customInstructions);
    toast.success(`${product.name} added to cart!`);
  };

  const whatsappUrl = generateWhatsAppUrl(
    WHATSAPP_NUMBER,
    `Hi! I'm interested in ${product.name}. Can you provide more details and pricing?`
  );

  return (
    <div className="min-h-screen bg-dark pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link to="/products" className="hover:text-gold-400 transition-colors flex items-center gap-1">
            <ChevronLeft size={14} /> Products
          </Link>
          <span>/</span>
          {product.category && (
            <>
              <span className="text-gray-500">{product.category.name}</span>
              <span>/</span>
            </>
          )}
          <span className="text-gray-300">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Main Image */}
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-800 mb-4">
              {currentImage ? (
                <img
                  src={currentImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-600">
                  No Image Available
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      activeImage === i ? 'border-gold-500' : 'border-gray-700'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Badges */}
            <div className="flex gap-2 mb-4">
              {product.is_featured && <span className="badge-gold">Featured</span>}
              {product.category && (
                <span className="badge-gold">{product.category.name}</span>
              )}
              {product.material && (
                <span className="bg-gray-700/60 text-gray-300 text-xs px-2.5 py-1 rounded-full">
                  {product.material}
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-serif font-bold text-white mb-3">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-end gap-2 mb-4">
              {product.price ? (
                <>
                  <span className="text-3xl font-bold text-gold-400">
                    {formatCurrency(product.price)}
                  </span>
                  {product.price_unit && (
                    <span className="text-gray-500 mb-1">/ {product.price_unit}</span>
                  )}
                </>
              ) : (
                <span className="text-gold-400 text-xl font-medium">Price on request</span>
              )}
            </div>

            {product.min_order_quantity && (
              <p className="text-sm text-gray-500 mb-4">
                Min. Order: {product.min_order_quantity} {product.price_unit ?? 'pieces'}
              </p>
            )}

            <div className="gold-divider mb-6" />

            {product.short_description && (
              <p className="text-gray-300 leading-relaxed mb-6">{product.short_description}</p>
            )}

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="mb-6">
                <h3 className="text-white font-semibold mb-3">Key Features</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle size={14} className="text-gold-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-4">
              <label className="text-gray-400 text-sm mb-2 block">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-lg border border-gold-700/40 flex items-center justify-center text-gold-400 hover:bg-gold-500/10 transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="text-white font-semibold text-lg w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-9 h-9 rounded-lg border border-gold-700/40 flex items-center justify-center text-gold-400 hover:bg-gold-500/10 transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Custom Instructions */}
            <div className="mb-6">
              <label className="text-gray-400 text-sm mb-2 block">Custom Instructions (optional)</label>
              <textarea
                value={customInstructions}
                onChange={(e) => setCustomInstructions(e.target.value)}
                placeholder="Any special requirements, colors, sizes, logo placement..."
                rows={3}
                className="input-field w-full resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                className="btn-gold flex-1 flex items-center justify-center gap-2"
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>
              <Link to="/booking" className="btn-crimson flex-1 flex items-center justify-center gap-2">
                Book Now
              </Link>
            </div>

            {/* WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-green-400 hover:text-green-300 text-sm transition-colors"
            >
              <MessageCircle size={16} />
              Inquire on WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Description & Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          {/* Full Description */}
          {product.description && (
            <div className="card-luxury p-6">
              <h2 className="text-xl font-serif font-bold text-white mb-4">Description</h2>
              <div className="gold-divider mb-4" />
              <p className="text-gray-400 leading-relaxed whitespace-pre-line">{product.description}</p>
            </div>
          )}

          {/* Specifications */}
          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className="card-luxury p-6">
              <h2 className="text-xl font-serif font-bold text-white mb-4">Specifications</h2>
              <div className="gold-divider mb-4" />
              <table className="w-full">
                <tbody>
                  {Object.entries(product.specifications).map(([key, val], i) => (
                    <tr
                      key={key}
                      className={`${i % 2 === 0 ? 'bg-white/5' : ''} text-sm`}
                    >
                      <td className="py-2 px-3 text-gray-400 font-medium w-1/2 capitalize">
                        {key.replace(/_/g, ' ')}
                      </td>
                      <td className="py-2 px-3 text-gray-300">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Reviews Section */}
        <div>
          <h2 className="text-2xl font-serif font-bold text-white mb-2">Customer Reviews</h2>
          <div className="gold-divider mb-8" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Reviews List */}
            <div>
              {reviews && reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="card-luxury p-5">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 font-bold text-sm">
                            {review.customer_name[0]}
                          </div>
                          <span className="text-white font-medium text-sm">{review.customer_name}</span>
                        </div>
                        <span className="text-gray-600 text-xs">{formatDate(review.created_at)}</span>
                      </div>
                      <div className="flex gap-0.5 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={i < review.rating ? 'text-gold-400 fill-gold-400' : 'text-gray-600'}
                          />
                        ))}
                      </div>
                      {review.comment && (
                        <p className="text-gray-400 text-sm italic">"{review.comment}"</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="card-luxury p-8 text-center">
                  <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
                </div>
              )}
            </div>

            {/* Review Form */}
            <div className="card-luxury p-6">
              <h3 className="text-white font-semibold text-lg mb-4">Write a Review</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Your Name</label>
                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    className="input-field w-full"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setReviewRating(star)}
                        className="focus:outline-none"
                      >
                        <Star
                          size={24}
                          className={
                            star <= (hoverRating || reviewRating)
                              ? 'text-gold-400 fill-gold-400'
                              : 'text-gray-600'
                          }
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Comment</label>
                  <textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="input-field w-full resize-none"
                    rows={4}
                    placeholder="Share your experience..."
                  />
                </div>
                <button
                  onClick={() => submitReview.mutate()}
                  disabled={!reviewName.trim() || submitReview.isPending}
                  className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitReview.isPending ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
