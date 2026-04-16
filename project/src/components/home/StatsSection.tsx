import { motion } from 'framer-motion';

const stats = [
  { value: '500+', label: 'Happy Clients' },
  { value: '50+', label: 'Product Designs' },
  { value: '15+', label: 'Years Experience' },
  { value: '100%', label: 'Quality Assured' },
];

export default function StatsSection() {
  return (
    <section className="bg-crimson-900 py-14 border-y border-gold-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-serif font-bold text-gold-400 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-300 text-sm tracking-widest uppercase">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
