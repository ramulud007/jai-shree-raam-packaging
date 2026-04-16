import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Package, ShoppingBag, Clock, MessageSquare } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { formatCurrency, formatDate, getStatusBadgeClass } from '../../lib/utils';
import type { Booking, ContactMessage } from '../../types';
import Spinner from '../../components/ui/Spinner';

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  value: number | string;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="rounded-xl border border-gold-800/20 p-6"
      style={{ backgroundColor: '#1a1a1a' }}
    >
      <div className="flex items-center justify-between mb-4">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}
        >
          <Icon size={20} />
        </div>
      </div>
      <p className="text-3xl font-bold text-white mb-1">{value}</p>
      <p className="text-gray-500 text-sm">{label}</p>
    </motion.div>
  );
}

export default function DashboardPage() {
  const { data: productCount, isLoading: loadingProducts } = useQuery({
    queryKey: ['admin-product-count'],
    queryFn: async () => {
      const { count } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true });
      return count ?? 0;
    },
  });

  const { data: bookingStats, isLoading: loadingBookings } = useQuery({
    queryKey: ['admin-booking-stats'],
    queryFn: async () => {
      const { count: total } = await supabase
        .from('bookings')
        .select('*', { count: 'exact', head: true });

      const { count: pending } = await supabase
        .from('bookings')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'pending');

      return { total: total ?? 0, pending: pending ?? 0 };
    },
  });

  const { data: unreadMessages, isLoading: loadingMessages } = useQuery({
    queryKey: ['admin-unread-messages'],
    queryFn: async () => {
      const { count } = await supabase
        .from('contact_messages')
        .select('*', { count: 'exact', head: true })
        .eq('is_read', false);
      return count ?? 0;
    },
  });

  const { data: recentBookings } = useQuery<Booking[]>({
    queryKey: ['admin-recent-bookings'],
    queryFn: async () => {
      const { data } = await supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);
      return (data as Booking[]) ?? [];
    },
  });

  const { data: recentMessages } = useQuery<ContactMessage[]>({
    queryKey: ['admin-recent-messages'],
    queryFn: async () => {
      const { data } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);
      return (data as ContactMessage[]) ?? [];
    },
  });

  const isLoading = loadingProducts || loadingBookings || loadingMessages;

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold text-white mb-1">Dashboard</h1>
        <p className="text-gray-500 text-sm">Welcome to JAI SHREE RAAM admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        <StatCard
          icon={Package}
          label="Total Products"
          value={productCount ?? 0}
          color="bg-gold-500/15 text-gold-400"
          delay={0}
        />
        <StatCard
          icon={ShoppingBag}
          label="Total Bookings"
          value={bookingStats?.total ?? 0}
          color="bg-blue-500/15 text-blue-400"
          delay={0.1}
        />
        <StatCard
          icon={Clock}
          label="Pending Bookings"
          value={bookingStats?.pending ?? 0}
          color="bg-crimson-800/40 text-crimson-400"
          delay={0.2}
        />
        <StatCard
          icon={MessageSquare}
          label="Unread Messages"
          value={unreadMessages ?? 0}
          color="bg-purple-500/15 text-purple-400"
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Bookings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="rounded-xl border border-gold-800/20 overflow-hidden"
          style={{ backgroundColor: '#1a1a1a' }}
        >
          <div className="px-5 py-4 border-b border-gold-800/20 flex items-center justify-between">
            <h2 className="text-white font-semibold">Recent Bookings</h2>
            <span className="text-gray-500 text-xs">Last 5</span>
          </div>
          <div className="divide-y divide-white/5">
            {recentBookings?.length === 0 && (
              <p className="text-gray-600 text-sm text-center py-6">No bookings yet</p>
            )}
            {recentBookings?.map((booking) => (
              <div key={booking.id} className="px-5 py-3 flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">
                    {booking.customer_name}
                  </p>
                  <p className="text-gray-500 text-xs font-mono">{booking.booking_number}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-gold-400 text-sm font-semibold">
                    {booking.total_amount ? formatCurrency(booking.total_amount) : '-'}
                  </p>
                  <span className={`text-xs ${getStatusBadgeClass(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Messages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="rounded-xl border border-gold-800/20 overflow-hidden"
          style={{ backgroundColor: '#1a1a1a' }}
        >
          <div className="px-5 py-4 border-b border-gold-800/20 flex items-center justify-between">
            <h2 className="text-white font-semibold">Recent Messages</h2>
            <span className="text-gray-500 text-xs">Last 5</span>
          </div>
          <div className="divide-y divide-white/5">
            {recentMessages?.length === 0 && (
              <p className="text-gray-600 text-sm text-center py-6">No messages yet</p>
            )}
            {recentMessages?.map((msg) => (
              <div key={msg.id} className="px-5 py-3 flex items-start gap-3">
                <div
                  className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                    !msg.is_read ? 'bg-gold-400' : 'bg-gray-700'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-white text-sm font-medium">{msg.name}</p>
                    <span className="text-gray-600 text-xs">{formatDate(msg.created_at)}</span>
                  </div>
                  <p className="text-gray-500 text-xs truncate">{msg.subject ?? 'No subject'}</p>
                  <p className="text-gray-400 text-xs truncate mt-0.5">{msg.message}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
