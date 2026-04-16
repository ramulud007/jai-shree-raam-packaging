import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Phone, Mail, MapPin, Clock, MessageCircle, CircleCheck as CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import PageHeader from '../components/ui/PageHeader';
import { supabase } from '../lib/supabase';
import { generateWhatsAppUrl } from '../lib/utils';

const WHATSAPP_NUMBER = '+919876543210';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().optional(),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    lines: ['+91 98765 43210', 'Mon-Sat: 9 AM - 7 PM'],
    href: 'tel:+919876543210',
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['info@jaishreeram.com', 'Reply within 24 hours'],
    href: 'mailto:info@jaishreeram.com',
  },
  {
    icon: MapPin,
    title: 'Address',
    lines: ['Mumbai, Maharashtra', 'India'],
    href: null,
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Monday - Saturday', '9:00 AM - 7:00 PM'],
    href: null,
  },
];

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('contact_messages').insert({
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject,
        message: data.message,
        is_read: false,
      });
      if (error) throw error;
      setIsSubmitted(true);
      reset();
      toast.success('Message sent successfully!');
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = generateWhatsAppUrl(
    WHATSAPP_NUMBER,
    'Hello! I would like to inquire about your packaging services.'
  );

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Get in touch with our team for quotes, inquiries, or any questions about our packaging services."
        backgroundImage="https://images.pexels.com/photos/5632397/pexels-photo-5632397.jpeg"
      />

      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left: Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="card-luxury p-5 flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-gold-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{info.title}</h3>
                      {info.lines.map((line, i) =>
                        info.href && i === 0 ? (
                          <a
                            key={i}
                            href={info.href}
                            className="block text-sm text-gray-400 hover:text-gold-400 transition-colors"
                          >
                            {line}
                          </a>
                        ) : (
                          <p key={i} className="text-sm text-gray-500">
                            {line}
                          </p>
                        )
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* WhatsApp CTA */}
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white rounded-xl p-4 transition-colors"
              >
                <MessageCircle size={22} />
                <div>
                  <p className="font-semibold text-sm">Quick Contact on WhatsApp</p>
                  <p className="text-green-200 text-xs">Usually replies within minutes</p>
                </div>
              </motion.a>
            </div>

            {/* Right: Contact Form + Map */}
            <div className="lg:col-span-2 space-y-8">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="card-luxury p-8"
              >
                <h2 className="text-xl font-serif font-bold text-white mb-6">Send Us a Message</h2>

                {isSubmitted ? (
                  <div className="text-center py-10">
                    <CheckCircle size={48} className="text-gold-400 mx-auto mb-4" />
                    <h3 className="text-white font-semibold text-lg mb-2">Message Sent!</h3>
                    <p className="text-gray-400 mb-4">
                      Thank you for reaching out. Our team will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="btn-outline-gold text-sm"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-gray-400 text-sm mb-1 block">
                          Full Name <span className="text-crimson-400">*</span>
                        </label>
                        <input
                          {...register('name')}
                          className="input-field w-full"
                          placeholder="Your name"
                        />
                        {errors.name && (
                          <p className="text-crimson-400 text-xs mt-1">{errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="text-gray-400 text-sm mb-1 block">
                          Email Address <span className="text-crimson-400">*</span>
                        </label>
                        <input
                          {...register('email')}
                          type="email"
                          className="input-field w-full"
                          placeholder="you@example.com"
                        />
                        {errors.email && (
                          <p className="text-crimson-400 text-xs mt-1">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-gray-400 text-sm mb-1 block">Phone (optional)</label>
                        <input
                          {...register('phone')}
                          className="input-field w-full"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                      <div>
                        <label className="text-gray-400 text-sm mb-1 block">
                          Subject <span className="text-crimson-400">*</span>
                        </label>
                        <input
                          {...register('subject')}
                          className="input-field w-full"
                          placeholder="Packaging inquiry"
                        />
                        {errors.subject && (
                          <p className="text-crimson-400 text-xs mt-1">{errors.subject.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="text-gray-400 text-sm mb-1 block">
                        Message <span className="text-crimson-400">*</span>
                      </label>
                      <textarea
                        {...register('message')}
                        rows={5}
                        className="input-field w-full resize-none"
                        placeholder="Tell us about your packaging requirements..."
                      />
                      {errors.message && (
                        <p className="text-crimson-400 text-xs mt-1">{errors.message.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-gold w-full disabled:opacity-60 disabled:cursor-not-allowed text-base py-3"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                )}
              </motion.div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="rounded-2xl overflow-hidden border border-gold-800/20"
                style={{ height: '280px' }}
              >
                <div
                  className="w-full h-full flex flex-col items-center justify-center"
                  style={{
                    background:
                      'linear-gradient(135deg, #1a1a1a 0%, #1a0505 50%, #1a1a1a 100%)',
                  }}
                >
                  <MapPin size={40} className="text-gold-500 mb-3" />
                  <p className="text-white font-semibold text-lg">Mumbai, Maharashtra</p>
                  <p className="text-gray-500 text-sm mt-1">India</p>
                  <a
                    href="https://maps.google.com/?q=Mumbai,Maharashtra,India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 text-gold-400 text-sm hover:text-gold-300 transition-colors underline"
                  >
                    View on Google Maps
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
