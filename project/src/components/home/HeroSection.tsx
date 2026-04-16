import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Package } from 'lucide-react';

const HERO_IMAGE = 'https://images.pexels.com/photos/5632397/pexels-photo-5632397.jpeg';

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.75)), url(${HERO_IMAGE}) center/cover no-repeat`,
      }}
    >
      {/* Decorative overlay pattern */}
      <div className="absolute inset-0 bg-pattern opacity-10" />

      {/* Crimson gradient at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-dark to-transparent" />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/40 rounded-full px-5 py-2 mb-8"
        >
          <Package size={14} className="text-gold-400" />
          <span className="text-gold-400 text-sm tracking-widest uppercase font-medium">
            Premium Packaging Solutions
          </span>
        </motion.div>

        {/* Company Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-4 leading-none"
        >
          <span className="text-gradient-gold">JAI SHREE RAAM</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-200 font-light mb-3 tracking-wide"
        >
          Packaging Services Pvt Ltd
        </motion.p>

        {/* Gold divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-px w-16 bg-gold-500" />
          <div className="w-2 h-2 rounded-full bg-gold-500" />
          <div className="h-px w-16 bg-gold-500" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-2xl md:text-3xl text-gold-300 font-serif font-medium mb-4"
        >
          Premium Packaging, Exceptional Presentation
        </motion.p>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          From hotel food packaging to luxury gift boxes — we deliver packaging solutions that
          elevate your brand and delight your customers. Custom designs, premium materials, timely
          delivery.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/products" className="btn-gold text-base px-8 py-3">
            Explore Products
          </Link>
          <Link to="/booking" className="btn-outline-white text-base px-8 py-3">
            Book Now
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={20} className="text-gold-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
