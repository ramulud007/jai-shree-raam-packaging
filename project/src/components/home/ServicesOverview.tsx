import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hotel, Gift, Image, Package, Baby, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Hotel,
    name: 'Hotel Food Packaging',
    description:
      'Premium food-grade packaging solutions tailored for hotels, restaurants and hospitality businesses ensuring freshness and elegance.',
    href: '/services',
  },
  {
    icon: Gift,
    name: 'Gift Packaging',
    description:
      'Luxurious gift wrapping and box solutions for corporate gifting, festivals, weddings, and special occasions.',
    href: '/services',
  },
  {
    icon: Image,
    name: 'Flex Designing',
    description:
      'Creative and high-impact flex banner and branding design services to amplify your brand identity.',
    href: '/services',
  },
  {
    icon: Package,
    name: 'Premium Packaging',
    description:
      'High-end custom packaging solutions for luxury brands, jewellery, electronics and premium products.',
    href: '/services',
  },
  {
    icon: Baby,
    name: 'Child Food Packaging',
    description:
      'Safe, fun and colourful food packaging designed specifically for children with child-safe materials.',
    href: '/services',
  },
];

export default function ServicesOverview() {
  return (
    <section className="section-padding bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold-500 text-xs tracking-widest uppercase font-medium mb-3">
              What We Offer
            </p>
            <h2 className="section-title">Our Services</h2>
            <div className="gold-divider mx-auto mt-4 mb-4 w-24" />
            <p className="section-subtitle max-w-2xl mx-auto">
              Comprehensive packaging solutions crafted with precision and care for businesses of
              all sizes.
            </p>
          </motion.div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-luxury group hover:border-gold-500/60 transition-colors p-6 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-crimson-900/80 border border-crimson-700/50 flex items-center justify-center mb-4 group-hover:bg-gold-500/10 group-hover:border-gold-500/50 transition-colors">
                  <Icon size={22} className="text-gold-400" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{service.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">
                  {service.description}
                </p>
                <Link
                  to={service.href}
                  className="inline-flex items-center gap-2 text-gold-400 text-sm font-medium hover:gap-3 transition-all"
                >
                  Learn More <ArrowRight size={14} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
