import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MailOpen, X, Phone, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import { supabase } from '../../lib/supabase';
import { formatDate } from '../../lib/utils';
import type { ContactMessage } from '../../types';
import Spinner from '../../components/ui/Spinner';

function MessageModal({
  message,
  onClose,
  onToggleRead,
}: {
  message: ContactMessage;
  onClose: () => void;
  onToggleRead: (id: string, isRead: boolean) => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-lg rounded-2xl border border-gold-800/30 overflow-hidden"
        style={{ backgroundColor: '#1a1a1a' }}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gold-800/20">
          <h2 className="text-white font-semibold">Message Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Header info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-500 text-xs mb-1">From</p>
              <p className="text-white font-medium">{message.name}</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Date</p>
              <p className="text-gray-300 text-sm flex items-center gap-1">
                <Clock size={12} className="text-gray-500" />
                {formatDate(message.created_at)}
              </p>
            </div>
            {message.email && (
              <div>
                <p className="text-gray-500 text-xs mb-1">Email</p>
                <a
                  href={`mailto:${message.email}`}
                  className="text-gold-400 text-sm hover:text-gold-300 transition-colors"
                >
                  {message.email}
                </a>
              </div>
            )}
            {message.phone && (
              <div>
                <p className="text-gray-500 text-xs mb-1">Phone</p>
                <a
                  href={`tel:${message.phone}`}
                  className="text-gold-400 text-sm flex items-center gap-1 hover:text-gold-300 transition-colors"
                >
                  <Phone size={12} />
                  {message.phone}
                </a>
              </div>
            )}
          </div>

          {/* Subject */}
          {message.subject && (
            <div>
              <p className="text-gray-500 text-xs mb-1">Subject</p>
              <p className="text-white font-medium">{message.subject}</p>
            </div>
          )}

          {/* Message */}
          <div>
            <p className="text-gray-500 text-xs mb-2">Message</p>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                {message.message}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => {
                onToggleRead(message.id, !message.is_read);
                onClose();
              }}
              className="flex-1 btn-outline-gold text-sm flex items-center justify-center gap-2"
            >
              {message.is_read ? (
                <>
                  <Mail size={15} /> Mark Unread
                </>
              ) : (
                <>
                  <MailOpen size={15} /> Mark Read
                </>
              )}
            </button>
            {message.email && (
              <a
                href={`mailto:${message.email}?subject=Re: ${message.subject ?? 'Your Inquiry'}`}
                className="flex-1 btn-gold text-sm flex items-center justify-center gap-2"
              >
                <Mail size={15} /> Reply by Email
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function MessagesAdminPage() {
  const queryClient = useQueryClient();
  const [viewMessage, setViewMessage] = useState<ContactMessage | null>(null);
  const [filterRead, setFilterRead] = useState<'all' | 'unread' | 'read'>('all');

  const { data: messages, isLoading } = useQuery<ContactMessage[]>({
    queryKey: ['admin-messages', filterRead],
    queryFn: async () => {
      let query = supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });
      if (filterRead === 'unread') query = query.eq('is_read', false);
      if (filterRead === 'read') query = query.eq('is_read', true);
      const { data, error } = await query;
      if (error) throw error;
      return (data as ContactMessage[]) ?? [];
    },
  });

  const toggleReadMutation = useMutation({
    mutationFn: async ({ id, isRead }: { id: string; isRead: boolean }) => {
      const { error } = await supabase
        .from('contact_messages')
        .update({ is_read: isRead })
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-messages'] });
      queryClient.invalidateQueries({ queryKey: ['admin-unread-messages'] });
      toast.success('Message status updated');
    },
    onError: () => {
      toast.error('Failed to update message');
    },
  });

  const handleToggleRead = (id: string, isRead: boolean) => {
    toggleReadMutation.mutate({ id, isRead });
  };

  const handleViewMessage = (msg: ContactMessage) => {
    setViewMessage(msg);
    if (!msg.is_read) {
      toggleReadMutation.mutate({ id: msg.id, isRead: true });
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold text-white mb-1">Messages</h1>
        <p className="text-gray-500 text-sm">Contact form submissions from customers</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6">
        {(['all', 'unread', 'read'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilterRead(f)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium capitalize border transition-colors ${
              filterRead === f
                ? 'bg-gold-500 text-black border-gold-500'
                : 'border-gold-700/30 text-gray-400 hover:border-gold-500/50 hover:text-gold-400'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="space-y-3">
          {messages?.length === 0 && (
            <div className="text-center py-16 text-gray-600">No messages found</div>
          )}
          {messages?.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-xl border px-5 py-4 flex items-start gap-4 cursor-pointer hover:border-gold-700/40 transition-colors ${
                !msg.is_read
                  ? 'border-gold-700/30 bg-gold-500/5'
                  : 'border-gold-800/20'
              }`}
              style={{ backgroundColor: !msg.is_read ? undefined : '#1a1a1a' }}
              onClick={() => handleViewMessage(msg)}
            >
              <div className="flex-shrink-0 mt-1">
                {msg.is_read ? (
                  <MailOpen size={18} className="text-gray-500" />
                ) : (
                  <Mail size={18} className="text-gold-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className={`text-sm font-medium ${!msg.is_read ? 'text-white' : 'text-gray-300'}`}>
                    {msg.name}
                  </p>
                  {!msg.is_read && (
                    <span className="w-2 h-2 rounded-full bg-gold-400 flex-shrink-0" />
                  )}
                  <span className="text-gray-600 text-xs ml-auto flex-shrink-0">
                    {formatDate(msg.created_at)}
                  </span>
                </div>
                <p className="text-gray-500 text-xs mb-1">{msg.email ?? 'No email'}</p>
                {msg.subject && (
                  <p className={`text-sm ${!msg.is_read ? 'text-gray-200' : 'text-gray-400'}`}>
                    {msg.subject}
                  </p>
                )}
                <p className="text-gray-600 text-xs truncate mt-0.5">{msg.message}</p>
              </div>

              {/* Quick toggle */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleRead(msg.id, !msg.is_read);
                }}
                className="flex-shrink-0 text-gray-500 hover:text-gold-400 transition-colors p-1"
                title={msg.is_read ? 'Mark as unread' : 'Mark as read'}
              >
                {msg.is_read ? <Mail size={14} /> : <MailOpen size={14} />}
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Message Detail Modal */}
      <AnimatePresence>
        {viewMessage && (
          <MessageModal
            message={viewMessage}
            onClose={() => setViewMessage(null)}
            onToggleRead={handleToggleRead}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
