import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import StatsSection from '../components/home/StatsSection';
import ServicesOverview from '../components/home/ServicesOverview';
import FeaturedProducts from '../components/home/FeaturedProducts';
import WhyChooseUs from '../components/home/WhyChooseUs';
import TestimonialsSection from '../components/home/TestimonialsSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesOverview />
      <FeaturedProducts />
      <WhyChooseUs />
      <TestimonialsSection />

      {/* CTA Section */}
      <section className="section-padding bg-crimson-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-5" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-gold-400 text-xs tracking-widest uppercase font-medium mb-4">
              Ready to Elevate Your Packaging?
            </p>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
              Let's Create Something{' '}
              <span className="text-gradient-gold">Extraordinary</span>
            </h2>
            <p className="text-gray-300 text-base md:text-lg mb-10 max-w-2xl mx-auto">
              Join 500+ businesses that trust JAI SHREE RAAM Packaging for their premium packaging
              needs. Get a custom quote today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/booking"
                className="btn-gold inline-flex items-center gap-2 text-base px-8 py-3"
              >
                Book Now <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn-outline-white text-base px-8 py-3">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
