import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Trash2, Plus, Minus, ShoppingCart, CircleCheck as CheckCircle, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../contexts/CartContext';
import { supabase } from '../lib/supabase';
import { formatCurrency, generateWhatsAppUrl } from '../lib/utils';

const WHATSAPP_NUMBER = '+919876543210';

const bookingSchema = z.object({
  customer_name: z.string().min(2, 'Name must be at least 2 characters'),
  customer_phone: z
    .string()
    .regex(/^(\+91|91)?[6-9]\d{9}$/, 'Enter a valid Indian phone number'),
  customer_email: z.string().email('Invalid email address').optional().or(z.literal('')),
  customer_address: z.string().min(10, 'Please enter a complete address'),
  custom_instructions: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

function generateBookingNumber() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `SR-${timestamp}-${random}`;
}

export default function BookingPage() {
  const { items, updateQuantity, removeItem, clearCart, getTotal } = useCart();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingNumber, setBookingNumber] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormData) => {
    if (items.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }

    setIsSubmitting(true);

    try {
      const bNumber = generateBookingNumber();
      const total = getTotal();

      const bookingItems = items.map((item) => ({
        product_id: item.product.id,
        product_name: item.product.name,
        quantity: item.quantity,
        price: item.product.price ?? 0,
        custom_instructions: item.custom_instructions,
      }));

      const { error } = await supabase.from('bookings').insert({
        booking_number: bNumber,
        customer_name: data.customer_name,
        customer_phone: data.customer_phone,
        customer_email: data.customer_email || null,
        customer_address: data.customer_address,
        items: bookingItems,
        total_amount: total,
        status: 'pending',
        custom_instructions: data.custom_instructions || null,
        whatsapp_sent: false,
        email_sent: false,
      });

      if (error) throw error;

      const message = `Hello! I have placed a booking with JAI SHREE RAAM Packaging Service.\n\nBooking Number: ${bNumber}\nName: ${data.customer_name}\nPhone: ${data.customer_phone}\nTotal: ${formatCurrency(total)}\n\nItems:\n${bookingItems.map((i) => `- ${i.product_name} x${i.quantity}`).join('\n')}\n\nPlease confirm my order. Thank you!`;

      const wUrl = generateWhatsAppUrl(WHATSAPP_NUMBER, message);

      setBookingNumber(bNumber);
      setWhatsappUrl(wUrl);
      clearCart();
      setIsSubmitted(true);
      toast.success('Booking placed successfully!');
    } catch (err) {
      toast.error('Failed to place booking. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-dark pt-20 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full card-luxury p-10 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-gold-500/20 border-2 border-gold-500/40 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} className="text-gold-400" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-white mb-2">Booking Confirmed!</h2>
          <p className="text-gray-400 mb-2">Your booking has been placed successfully.</p>
          <div className="bg-gold-500/10 border border-gold-500/30 rounded-xl p-4 mb-6">
            <p className="text-xs text-gray-500 mb-1">Booking Number</p>
            <p className="text-gold-400 font-mono font-bold text-lg">{bookingNumber}</p>
          </div>
          <p className="text-gray-400 text-sm mb-6">
            Share your booking on WhatsApp to get a quick confirmation from our team.
          </p>
          <div className="flex flex-col gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} />
              Confirm on WhatsApp
            </a>
            <Link to="/products" className="btn-outline-gold">
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-white mb-2">Your Cart & Booking</h1>
        <div className="gold-divider mb-10" />

        {items.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mx-auto mb-4">
              <ShoppingCart size={28} className="text-gray-600" />
            </div>
            <h2 className="text-white text-xl font-semibold mb-3">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Add some products to get started.</p>
            <Link to="/products" className="btn-gold">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Cart Items + Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Cart Items */}
              <div>
                <h2 className="text-white font-semibold text-lg mb-4">
                  Cart Items ({items.length})
                </h2>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.product.id} className="card-luxury p-4 flex items-start gap-4">
                      {/* Image */}
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-800 flex-shrink-0">
                        {item.product.images?.[0] ? (
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-700" />
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium text-sm mb-1 truncate">
                          {item.product.name}
                        </p>
                        <p className="text-gold-400 text-sm font-semibold mb-3">
                          {item.product.price
                            ? formatCurrency(item.product.price)
                            : 'Price on request'}
                          {item.product.price_unit && (
                            <span className="text-gray-500 font-normal ml-1">
                              / {item.product.price_unit}
                            </span>
                          )}
                        </p>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-lg border border-gray-600 flex items-center justify-center text-gray-400 hover:border-gold-500/60 hover:text-gold-400 transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-white text-sm font-medium w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-lg border border-gray-600 flex items-center justify-center text-gray-400 hover:border-gold-500/60 hover:text-gold-400 transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>

                      {/* Price & Remove */}
                      <div className="flex flex-col items-end gap-3">
                        {item.product.price && (
                          <p className="text-gold-400 font-bold text-sm">
                            {formatCurrency(item.product.price * item.quantity)}
                          </p>
                        )}
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-gray-600 hover:text-crimson-400 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking Form */}
              <div className="card-luxury p-6">
                <h2 className="text-white font-semibold text-lg mb-6">Booking Details</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-gray-400 text-sm mb-1 block">
                        Full Name <span className="text-crimson-400">*</span>
                      </label>
                      <input
                        {...register('customer_name')}
                        className="input-field w-full"
                        placeholder="Rajesh Sharma"
                      />
                      {errors.customer_name && (
                        <p className="text-crimson-400 text-xs mt-1">{errors.customer_name.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="text-gray-400 text-sm mb-1 block">
                        Phone Number <span className="text-crimson-400">*</span>
                      </label>
                      <input
                        {...register('customer_phone')}
                        className="input-field w-full"
                        placeholder="+91 98765 43210"
                      />
                      {errors.customer_phone && (
                        <p className="text-crimson-400 text-xs mt-1">{errors.customer_phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-400 text-sm mb-1 block">Email (optional)</label>
                    <input
                      {...register('customer_email')}
                      type="email"
                      className="input-field w-full"
                      placeholder="you@example.com"
                    />
                    {errors.customer_email && (
                      <p className="text-crimson-400 text-xs mt-1">{errors.customer_email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-gray-400 text-sm mb-1 block">
                      Delivery Address <span className="text-crimson-400">*</span>
                    </label>
                    <textarea
                      {...register('customer_address')}
                      className="input-field w-full resize-none"
                      rows={3}
                      placeholder="Building, Street, Area, City, State - PIN"
                    />
                    {errors.customer_address && (
                      <p className="text-crimson-400 text-xs mt-1">{errors.customer_address.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-gray-400 text-sm mb-1 block">
                      Special Instructions (optional)
                    </label>
                    <textarea
                      {...register('custom_instructions')}
                      className="input-field w-full resize-none"
                      rows={3}
                      placeholder="Any special requirements, preferred delivery time, custom notes..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-gold w-full disabled:opacity-60 disabled:cursor-not-allowed text-base py-3"
                  >
                    {isSubmitting ? 'Placing Order...' : 'Place Booking'}
                  </button>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="card-luxury p-6 sticky top-24">
                <h2 className="text-white font-semibold text-lg mb-4">Order Summary</h2>
                <div className="gold-divider mb-4" />
                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span className="text-gray-400 truncate mr-2">
                        {item.product.name} × {item.quantity}
                      </span>
                      <span className="text-gray-300 flex-shrink-0">
                        {item.product.price
                          ? formatCurrency(item.product.price * item.quantity)
                          : '-'}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="gold-divider mb-4" />
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-300 font-medium">Subtotal</span>
                  <span className="text-gold-400 font-bold text-xl">
                    {formatCurrency(getTotal())}
                  </span>
                </div>
                <p className="text-gray-600 text-xs text-center">
                  Final pricing may vary based on customization. Our team will confirm the exact
                  amount after review.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
