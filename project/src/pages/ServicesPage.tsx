import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hotel, Gift, Image, Package, Baby, CircleCheck as CheckCircle, ArrowRight, Phone, FileText, Settings, Truck } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';

const services = [
  {
    icon: Hotel,
    name: 'Hotel Food Packaging',
    slug: 'hotel',
    image: 'https://images.pexels.com/photos/6205791/pexels-photo-6205791.jpeg',
    description:
      'Premium food-grade packaging solutions specially crafted for the hospitality industry. Our hotel packaging combines functionality with elegance to represent your brand excellently.',
    features: [
      'Food-grade safe materials',
      'Custom logo printing',
      'Takeaway boxes & containers',
      'Carry bags & wrapping paper',
      'Temperature-resistant options',
      'Eco-friendly alternatives',
    ],
  },
  {
    icon: Gift,
    name: 'Gift Packaging',
    slug: 'gift',
    image: 'https://images.pexels.com/photos/5632398/pexels-photo-5632398.jpeg',
    description:
      'Transform your gifts into memorable experiences with our luxury gift packaging solutions. Perfect for weddings, corporate events, festivals, and personal celebrations.',
    features: [
      'Rigid gift boxes',
      'Custom ribbon & bows',
      'Personalized inserts',
      'Velvet & satin lining',
      'Gold & silver foiling',
      'Window cut-out designs',
    ],
  },
  {
    icon: Image,
    name: 'Flex Designing',
    slug: 'flex',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg',
    description:
      'High-impact flex banner and branding design services that make your business stand out. From concept to print, we deliver visually stunning designs.',
    features: [
      'High-resolution printing',
      'UV-resistant inks',
      'Indoor & outdoor options',
      'Custom sizes available',
      'Quick turnaround',
      'Brand guideline adherence',
    ],
  },
  {
    icon: Package,
    name: 'Premium Packaging',
    slug: 'premium',
    image: 'https://images.pexels.com/photos/5632401/pexels-photo-5632401.jpeg',
    description:
      'Luxury packaging solutions for premium brands and products. Our high-end packaging uses the finest materials to create an unboxing experience that wows.',
    features: [
      'Rigid board construction',
      'Gold/silver embossing',
      'Magnetic closures',
      'Custom foam inserts',
      'Hot foil stamping',
      'Matte & gloss lamination',
    ],
  },
  {
    icon: Baby,
    name: 'Child Food Packaging',
    slug: 'child',
    image: 'https://images.pexels.com/photos/8473177/pexels-photo-8473177.jpeg',
    description:
      'Safe, fun, and colourful food packaging designed with children in mind. All materials are BPA-free and food-safe, with delightful designs kids love.',
    features: [
      'BPA-free materials',
      'Fun character designs',
      'Easy-open features',
      'Portion control sizes',
      'Spill-resistant options',
      'Recyclable materials',
    ],
  },
];

const steps = [
  {
    icon: Phone,
    step: '01',
    title: 'Consultation',
    desc: 'Contact us and share your packaging requirements, quantity, and design preferences.',
  },
  {
    icon: FileText,
    step: '02',
    title: 'Design & Quote',
    desc: 'Our team creates custom designs and provides a competitive quote within 24 hours.',
  },
  {
    icon: Settings,
    step: '03',
    title: 'Production',
    desc: 'Once approved, we start production using premium materials with strict quality control.',
  },
  {
    icon: Truck,
    step: '04',
    title: 'Delivery',
    desc: 'Your packaging is carefully packed and delivered to your doorstep on the agreed date.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive packaging solutions for every need — from hotel food packaging to luxury gift boxes."
        backgroundImage="https://images.pexels.com/photos/5632397/pexels-photo-5632397.jpeg"
      />

      {/* Services */}
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${
                    !isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Image */}
                  <div className={`${!isEven ? 'lg:order-2' : ''}`}>
                    <div className="rounded-2xl overflow-hidden aspect-video bg-gray-800 relative">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${!isEven ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-crimson-900/80 border border-crimson-700/50 flex items-center justify-center">
                        <Icon size={22} className="text-gold-400" />
                      </div>
                      <span className="badge-gold">{service.name}</span>
                    </div>

                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
                      {service.name}
                    </h2>
                    <p className="text-gray-400 leading-relaxed mb-6">{service.description}</p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2.5 text-sm text-gray-300">
                          <CheckCircle size={15} className="text-gold-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link
                      to="/booking"
                      className="btn-gold inline-flex items-center gap-2"
                    >
                      Book This Service <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-gradient-to-b from-black to-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gold-500 text-xs tracking-widest uppercase font-medium mb-3">
                Simple Process
              </p>
              <h2 className="section-title">How It Works</h2>
              <div className="gold-divider mx-auto mt-4 w-24" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="text-center"
                >
                  <div className="relative inline-block mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-crimson-900/80 border border-crimson-700/50 flex items-center justify-center mx-auto">
                      <Icon size={26} className="text-gold-400" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gold-500 text-black text-xs font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-crimson-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-gray-300 mb-8">
              Contact us today for a free consultation and custom quote for your packaging needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/booking" className="btn-gold inline-flex items-center gap-2">
                Book Service <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn-outline-white">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
