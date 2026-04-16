import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { generateWhatsAppUrl } from '../../lib/utils';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const services = [
  'Hotel Food Packaging',
  'Gift Packaging',
  'Flex Designing',
  'Premium Packaging',
  'Child Food Packaging',
];

const WHATSAPP_NUMBER = '+919876543210';

export default function Footer() {
  const whatsappUrl = generateWhatsAppUrl(
    WHATSAPP_NUMBER,
    'Hello! I am interested in your packaging services.'
  );

  return (
    <footer style={{ backgroundColor: '#1a1a1a' }} className="text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="block mb-4">
              <span className="text-2xl font-serif font-bold text-gold-400">JAI SHREE RAAM</span>
              <br />
              <span className="text-sm text-gray-400 tracking-widest uppercase">
                Packaging Service
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Premium packaging solutions crafted with excellence. Delivering quality and elegance
              to every package since 2009.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold-400 font-semibold text-sm tracking-widest uppercase mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-400 hover:text-gold-400 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-600 flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-gold-400 font-semibold text-sm tracking-widest uppercase mb-5">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-sm text-gray-400 hover:text-gold-400 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-600 flex-shrink-0" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-gold-400 font-semibold text-sm tracking-widest uppercase mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-gold-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Phone</p>
                  <a
                    href="tel:+919876543210"
                    className="text-sm text-gray-300 hover:text-gold-400 transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-gold-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Email</p>
                  <a
                    href="mailto:info@jaishreeram.com"
                    className="text-sm text-gray-300 hover:text-gold-400 transition-colors"
                  >
                    info@jaishreeram.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Address</p>
                  <p className="text-sm text-gray-300">Mumbai, Maharashtra, India</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Gold Divider */}
        <div className="gold-divider mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 text-center md:text-left">
            &copy; 2024 JAI SHREE RAAM Packaging Service Pvt Limited. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">Crafted with excellence for premium packaging</p>
        </div>
      </div>
    </footer>
  );
}
