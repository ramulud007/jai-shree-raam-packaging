import { motion } from 'framer-motion';
import { ShieldCheck, Palette, Truck, BadgeDollarSign } from 'lucide-react';

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Quality Materials',
    description:
      'We use only premium, food-grade and eco-friendly materials ensuring your packaging is safe, durable and impressive.',
  },
  {
    icon: Palette,
    title: 'Custom Designs',
    description:
      'Our in-house design team creates bespoke packaging tailored to your brand identity, requirements and aesthetics.',
  },
  {
    icon: Truck,
    title: 'Timely Delivery',
    description:
      'We understand deadlines matter. Our streamlined production process ensures on-time delivery without compromise.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Affordable Pricing',
    description:
      'Competitive pricing with flexible order quantities. Premium packaging that fits your budget — no hidden costs.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-gradient-to-b from-black to-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-gold-500 text-xs tracking-widest uppercase font-medium mb-3">
              Why Us
            </p>
            <h2 className="section-title mb-4">Why Choose JAI SHREE RAAM?</h2>
            <div className="gold-divider mb-6" />
            <p className="text-gray-400 leading-relaxed mb-8">
              With over 15 years of experience in the packaging industry, JAI SHREE RAAM Packaging
              Service has established itself as the trusted partner for businesses that demand
              nothing but the best. Our commitment to quality, innovation, and customer
              satisfaction sets us apart.
            </p>

            <div className="grid grid-cols-1 gap-6">
              {reasons.slice(0, 2).map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-gold-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{reason.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{reason.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: More reasons */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 gap-6"
          >
            {reasons.slice(2).map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="card-luxury p-6 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-crimson-900/80 border border-crimson-700/50 flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-gold-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{reason.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{reason.description}</p>
                  </div>
                </motion.div>
              );
            })}

            {/* Decorative card */}
            <div
              className="rounded-2xl p-6 text-center border border-gold-500/30"
              style={{
                background: 'linear-gradient(135deg, #8B0000/20, #D4AF37/10)',
                backgroundColor: 'rgba(139,0,0,0.15)',
              }}
            >
              <p className="text-4xl font-serif font-bold text-gold-400 mb-1">15+</p>
              <p className="text-gray-300 text-sm">Years of packaging excellence in Mumbai</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
