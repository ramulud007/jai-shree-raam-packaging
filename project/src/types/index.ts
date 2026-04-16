export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  image_url: string | null;
  sort_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  short_description: string | null;
  price: number | null;
  price_unit: string | null;
  images: string[];
  features: string[];
  specifications: Record<string, string>;
  material: string | null;
  is_featured: boolean;
  is_active: boolean;
  stock_quantity: number | null;
  min_order_quantity: number | null;
  tags: string[];
  ai_description: string | null;
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface BookingItem {
  product_id: string;
  product_name: string;
  quantity: number;
  price: number;
  custom_instructions?: string;
}

export interface Booking {
  id: string;
  booking_number: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  customer_address: string;
  items: BookingItem[];
  total_amount: number | null;
  status: string;
  custom_instructions: string | null;
  notes: string | null;
  whatsapp_sent: boolean;
  email_sent: boolean;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  product_id: string | null;
  customer_name: string;
  rating: number;
  comment: string | null;
  is_approved: boolean;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  custom_instructions: string;
}

export interface AdminProfile {
  id: string;
  full_name: string | null;
  role: string | null;
  created_at: string;
}
