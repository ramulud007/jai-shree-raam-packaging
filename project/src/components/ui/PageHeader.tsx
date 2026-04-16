import { motion } from 'framer-motion';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

export default function PageHeader({ title, subtitle, backgroundImage }: PageHeaderProps) {
  return (
    <section
      className="relative pt-32 pb-20 flex items-center justify-center overflow-hidden"
      style={{
        minHeight: '320px',
        background: backgroundImage
          ? `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url(${backgroundImage}) center/cover no-repeat`
          : 'linear-gradient(135deg, #0f0f0f 0%, #1a0505 50%, #0f0f0f 100%)',
      }}
    >
      {/* Decorative gold line left */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold-500/50 to-transparent" />
      {/* Decorative gold line right */}
      <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold-500/50 to-transparent" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gold-500" />
            <span className="text-gold-500 text-xs tracking-widest uppercase font-medium">
              JAI SHREE RAAM Packaging
            </span>
            <div className="h-px w-12 bg-gold-500" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto">{subtitle}</p>
          )}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-dark to-transparent" />
    </section>
  );
}
