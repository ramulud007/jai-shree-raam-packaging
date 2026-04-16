import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { supabase } from '../../lib/supabase';
import { formatCurrency, formatDate, getStatusBadgeClass, generateWhatsAppUrl } from '../../lib/utils';
import type { Booking, BookingItem } from '../../types';
import Spinner from '../../components/ui/Spinner';

const STATUSES = ['all', 'pending', 'confirmed', 'processing', 'delivered', 'cancelled'];

function BookingModal({
  booking,
  onClose,
  onStatusUpdate,
}: {
  booking: Booking;
  onClose: () => void;
  onStatusUpdate: (id: string, status: string) => void;
}) {
  const [updating, setUpdating] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(booking.status);

  const handleUpdate = async () => {
    setUpdating(true);
    await onStatusUpdate(booking.id, selectedStatus);
    setUpdating(false);
  };

  const whatsappUrl = generateWhatsAppUrl(
    booking.customer_phone,
    `Hello ${booking.customer_name}! This is regarding your booking #${booking.booking_number} with JAI SHREE RAAM Packaging Service. Please contact us for any queries at +91 98765 43210.`
  );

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
          <div>
            <h2 className="text-white font-semibold">Booking Details</h2>
            <p className="text-gray-500 text-xs font-mono">{booking.booking_number}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Customer Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-500 text-xs mb-1">Customer Name</p>
              <p className="text-white font-medium">{booking.customer_name}</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Phone</p>
              <a href={`tel:${booking.customer_phone}`} className="text-gold-400 font-medium hover:text-gold-300">
                {booking.customer_phone}
              </a>
            </div>
            {booking.customer_email && (
              <div>
                <p className="text-gray-500 text-xs mb-1">Email</p>
                <p className="text-gray-300 text-sm">{booking.customer_email}</p>
              </div>
            )}
            <div>
              <p className="text-gray-500 text-xs mb-1">Created At</p>
              <p className="text-gray-300 text-sm">{formatDate(booking.created_at)}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-500 text-xs mb-1">Address</p>
              <p className="text-gray-300 text-sm">{booking.customer_address}</p>
            </div>
          </div>

          {/* Items */}
          <div>
            <p className="text-gray-500 text-xs mb-3 uppercase tracking-wider">Order Items</p>
            <div className="space-y-2">
              {(booking.items as BookingItem[]).map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-2.5"
                >
                  <div>
                    <p className="text-white text-sm font-medium">{item.product_name}</p>
                    {item.custom_instructions && (
                      <p className="text-gray-500 text-xs mt-0.5">
                        Note: {item.custom_instructions}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-gold-400 text-sm font-semibold">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                    <p className="text-gray-500 text-xs">
                      {formatCurrency(item.price)} × {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-between items-center border-t border-white/10 pt-4">
            <span className="text-gray-400 font-medium">Total Amount</span>
            <span className="text-gold-400 font-bold text-xl">
              {booking.total_amount ? formatCurrency(booking.total_amount) : '-'}
            </span>
          </div>

          {/* Custom Instructions */}
          {booking.custom_instructions && (
            <div>
              <p className="text-gray-500 text-xs mb-1">Special Instructions</p>
              <p className="text-gray-300 text-sm bg-white/5 rounded-lg px-4 py-2.5">
                {booking.custom_instructions}
              </p>
            </div>
          )}

          {/* Status Update */}
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <label className="text-gray-500 text-xs mb-1.5 block">Update Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="input-field w-full text-sm"
              >
                {STATUSES.filter((s) => s !== 'all').map((s) => (
                  <option key={s} value={s}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={handleUpdate}
              disabled={updating || selectedStatus === booking.status}
              className="btn-gold text-sm py-2 px-4 mt-5 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {updating ? 'Updating...' : 'Update'}
            </button>
          </div>

          {/* WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            <MessageCircle size={16} />
            WhatsApp Customer
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default function BookingsAdminPage() {
  const queryClient = useQueryClient();
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [viewBooking, setViewBooking] = useState<Booking | null>(null);

  const { data: bookings, isLoading } = useQuery<Booking[]>({
    queryKey: ['admin-bookings', selectedStatus],
    queryFn: async () => {
      let query = supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false });
      if (selectedStatus !== 'all') {
        query = query.eq('status', selectedStatus);
      }
      const { data, error } = await query;
      if (error) throw error;
      return (data as Booking[]) ?? [];
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-bookings'] });
      toast.success('Booking status updated');
    },
    onError: () => {
      toast.error('Failed to update status');
    },
  });

  const handleStatusUpdate = async (id: string, status: string) => {
    await updateStatusMutation.mutateAsync({ id, status });
    if (viewBooking?.id === id) {
      setViewBooking((prev) => prev ? { ...prev, status } : null);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold text-white mb-1">Bookings</h1>
        <p className="text-gray-500 text-sm">Manage customer orders and bookings</p>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-6 pb-1">
        {STATUSES.map((status) => (
          <button
            key={status}
            onClick={() => setSelectedStatus(status)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium capitalize border transition-colors ${
              selectedStatus === status
                ? 'bg-gold-500 text-black border-gold-500'
                : 'border-gold-700/30 text-gray-400 hover:border-gold-500/50 hover:text-gold-400'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : (
        <div
          className="rounded-xl border border-gold-800/20 overflow-hidden"
          style={{ backgroundColor: '#1a1a1a' }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gold-800/20">
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">
                    Booking #
                  </th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">
                    Customer
                  </th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3 hidden sm:table-cell">
                    Phone
                  </th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3 hidden md:table-cell">
                    Amount
                  </th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">
                    Status
                  </th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3 hidden lg:table-cell">
                    Date
                  </th>
                  <th className="text-right text-xs text-gray-500 uppercase tracking-wider px-5 py-3">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {bookings?.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center text-gray-600 py-10">
                      No bookings found
                    </td>
                  </tr>
                )}
                {bookings?.map((booking) => (
                  <tr key={booking.id} className="hover:bg-white/3 transition-colors">
                    <td className="px-5 py-3">
                      <span className="text-gold-400 font-mono text-xs">{booking.booking_number}</span>
                    </td>
                    <td className="px-5 py-3">
                      <p className="text-white text-sm font-medium">{booking.customer_name}</p>
                    </td>
                    <td className="px-5 py-3 hidden sm:table-cell">
                      <span className="text-gray-400 text-sm">{booking.customer_phone}</span>
                    </td>
                    <td className="px-5 py-3 hidden md:table-cell">
                      <span className="text-gold-400 text-sm font-semibold">
                        {booking.total_amount ? formatCurrency(booking.total_amount) : '-'}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-medium ${getStatusBadgeClass(booking.status)}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 hidden lg:table-cell">
                      <span className="text-gray-500 text-xs">{formatDate(booking.created_at)}</span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        onClick={() => setViewBooking(booking)}
                        className="p-1.5 text-gray-400 hover:text-gold-400 transition-colors"
                      >
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Booking Detail Modal */}
      <AnimatePresence>
        {viewBooking && (
          <BookingModal
            booking={viewBooking}
            onClose={() => setViewBooking(null)}
            onStatusUpdate={handleStatusUpdate}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
