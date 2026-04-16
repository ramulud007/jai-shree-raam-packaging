import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    company: 'The Grand Mumbai Hotel',
    rating: 5,
    text: "JAI SHREE RAAM Packaging has been our trusted partner for over 5 years. Their hotel food packaging is absolutely top-notch — premium quality, excellent presentation, and always delivered on time. Our guests always compliment the packaging!",
  },
  {
    id: 2,
    name: 'Priya Mehta',
    company: 'Mehta Gifts & Accessories',
    rating: 5,
    text: "We approached JAI SHREE RAAM for our Diwali gift packaging this year and were blown away by the results. The custom designs, the quality of materials, and the attention to detail were exceptional. We've already placed our order for next year!",
  },
  {
    id: 3,
    name: 'Amit Patel',
    company: 'Patel Food Products',
    rating: 5,
    text: "Excellent service from start to finish. The team understood our requirements perfectly and delivered packaging that truly represents our brand. The flex designs they created for us have significantly increased our brand visibility.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? 'text-gold-400 fill-gold-400' : 'text-gray-600'}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="section-padding bg-gradient-to-b from-dark to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold-500 text-xs tracking-widest uppercase font-medium mb-3">
              Client Stories
            </p>
            <h2 className="section-title">What Our Clients Say</h2>
            <div className="gold-divider mx-auto mt-4 w-24" />
          </motion.div>
        </div>

        {/* Desktop: All 3 cards */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="card-luxury p-6 flex flex-col relative"
            >
              <Quote
                size={32}
                className="text-gold-600/30 absolute top-4 right-4"
              />
              <StarRating rating={t.rating} />
              <p className="text-gray-300 text-sm leading-relaxed mt-4 mb-6 flex-1 italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 font-bold text-sm flex-shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: Carousel */}
        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.3 }}
                className="card-luxury p-6 relative"
              >
                <Quote size={28} className="text-gold-600/30 absolute top-4 right-4" />
                <StarRating rating={testimonials[activeIndex].rating} />
                <p className="text-gray-300 text-sm leading-relaxed mt-4 mb-6 italic">
                  "{testimonials[activeIndex].text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 font-bold text-sm">
                    {testimonials[activeIndex].name[0]}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">
                      {testimonials[activeIndex].name}
                    </p>
                    <p className="text-gray-500 text-xs">{testimonials[activeIndex].company}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gold-500/40 flex items-center justify-center text-gold-400 hover:bg-gold-500/10 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === activeIndex ? 'bg-gold-400' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gold-500/40 flex items-center justify-center text-gold-400 hover:bg-gold-500/10 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
