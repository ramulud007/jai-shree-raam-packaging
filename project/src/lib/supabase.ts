import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xkndozsobnjupgbszcgu.supabase.co';
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhrbmRvenNvYm5qdXBnYnN6Y2d1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyNDM4NjQsImV4cCI6MjA5MTgxOTg2NH0._v9db1yWv8B8r4GPmX3rfgDM_BpnyQUycByGn3VpbMQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          icon: string | null;
          image_url: string | null;
          sort_order: number;
          created_at: string;
        };
      };
      products: {
        Row: {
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
          specifications: Record<string, string> | null;
          material: string | null;
          is_featured: boolean;
          is_active: boolean;
          stock_quantity: number | null;
          min_order_quantity: number | null;
          tags: string[];
          ai_description: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          booking_number: string;
          customer_name: string;
          customer_phone: string;
          customer_email: string | null;
          customer_address: string;
          items: unknown;
          total_amount: number | null;
          status: string;
          custom_instructions: string | null;
          notes: string | null;
          whatsapp_sent: boolean;
          email_sent: boolean;
          created_at: string;
          updated_at: string;
        };
      };
      reviews: {
        Row: {
          id: string;
          product_id: string | null;
          customer_name: string;
          rating: number;
          comment: string | null;
          is_approved: boolean;
          created_at: string;
        };
      };
      admin_profiles: {
        Row: {
          id: string;
          full_name: string | null;
          role: string | null;
          created_at: string;
        };
      };
      contact_messages: {
        Row: {
          id: string;
          name: string;
          email: string | null;
          phone: string | null;
          subject: string | null;
          message: string;
          is_read: boolean;
          created_at: string;
        };
      };
    };
  };
};
