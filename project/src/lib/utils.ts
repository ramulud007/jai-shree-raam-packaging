import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'dd MMM yyyy');
}

export function generateWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

export function truncate(str: string, n: number): string {
  if (str.length <= n) return str;
  return str.slice(0, n - 3) + '...';
}

export function getStatusBadgeClass(status: string): string {
  switch (status.toLowerCase()) {
    case 'pending':
      return 'badge-status-pending';
    case 'confirmed':
      return 'badge-status-confirmed';
    case 'processing':
      return 'badge-status-processing';
    case 'delivered':
      return 'badge-status-delivered';
    case 'cancelled':
      return 'badge-status-cancelled';
    default:
      return 'badge-gold';
  }
}
