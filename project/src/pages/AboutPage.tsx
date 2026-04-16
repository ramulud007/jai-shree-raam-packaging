import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Award, Users, ArrowRight } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';

const teamMembers = [
  {
    name: 'Ramesh Gupta',
    role: 'Founder & CEO',
    description:
      'With 20+ years in the packaging industry, Ramesh founded JAI SHREE RAAM with a vision to bring premium packaging within reach of every business.',
    initials: 'RG',
  },
  {
    name: 'Sunita Patel',
    role: 'Creative Director',
    description:
      'Sunita leads our design team, bringing creativity and brand expertise to every packaging project. She has designed over 500 unique packaging solutions.',
    initials: 'SP',
  },
  {
    name: 'Arjun Mehta',
    role: 'Operations Manager',
    description:
      'Arjun ensures smooth production and timely delivery. His expertise in supply chain management keeps our operations running flawlessly.',
    initials: 'AM',
  },
];

const values = [
  {
    icon: Award,
    title: 'Excellence',
    desc: 'We pursue excellence in every packaging solution we create, using premium materials and meticulous craftsmanship.',
  },
  {
    icon: Heart,
    title: 'Passion',
    desc: "Our love for packaging design drives us to innovate constantly and deliver results that exceed expectations.",
  },
  {
    icon: Users,
    title: 'Partnership',
    desc: "We don't just sell packaging — we partner with businesses to build their brand identity through exceptional packaging.",
  },
  {
    icon: Target,
    title: 'Precision',
    desc: "Every cut, every fold, every print is executed with absolute precision to ensure your packaging is flawless.",
  },
];

const stats = [
  { value: '2009', label: 'Founded' },
  { value: '500+', label: 'Clients Served' },
  { value: '50+', label: 'Product Lines' },
  { value: '15+', label: 'Years Experience' },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="Learn about our journey, values, and the team behind JAI SHREE RAAM Packaging Service."
        backgroundImage="https://images.pexels.com/photos/5632397/pexels-photo-5632397.jpeg"
      />

      {/* Company Story */}
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-gold-500 text-xs tracking-widest uppercase font-medium mb-3">
                Our Story
              </p>
              <h2 className="section-title mb-4">Building Premium Packaging Since 2009</h2>
              <div className="gold-divider mb-6" />
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  JAI SHREE RAAM Packaging Service was established in 2009 in Mumbai with a simple
                  yet powerful vision: to make premium packaging accessible to businesses of all
                  sizes. What began as a small workshop has grown into a full-scale packaging
                  company serving over 500 businesses across Maharashtra.
                </p>
                <p>
                  Our journey has been driven by a relentless commitment to quality, innovation,
                  and customer satisfaction. Over the years, we have expanded our services to cover
                  hotel packaging, gift packaging, flex designing, premium packaging, and child
                  food packaging — serving industries from hospitality to retail.
                </p>
                <p>
                  Today, JAI SHREE RAAM is recognized as one of Mumbai's most trusted packaging
                  partners, known for exceptional quality, creative designs, and reliable delivery.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-2 gap-5"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="card-luxury p-6 text-center"
                >
                  <div className="text-3xl md:text-4xl font-serif font-bold text-gold-400 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-gradient-to-b from-black to-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-luxury p-8"
            >
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mb-5">
                <Target size={22} className="text-gold-400" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-3">Our Mission</h3>
              <div className="gold-divider mb-4" />
              <p className="text-gray-400 leading-relaxed">
                To deliver premium packaging solutions that enhance brand value, protect products,
                and create memorable unboxing experiences — while maintaining the highest standards
                of quality, sustainability, and customer service.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="card-luxury p-8"
            >
              <div className="w-12 h-12 rounded-xl bg-crimson-900/80 border border-crimson-700/50 flex items-center justify-center mb-5">
                <Eye size={22} className="text-gold-400" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-3">Our Vision</h3>
              <div className="gold-divider mb-4" />
              <p className="text-gray-400 leading-relaxed">
                To be India's most trusted premium packaging company, recognized for innovation,
                excellence, and the ability to transform ordinary packaging into extraordinary brand
                experiences that leave lasting impressions.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gold-500 text-xs tracking-widest uppercase font-medium mb-3">
                What We Stand For
              </p>
              <h2 className="section-title">Our Core Values</h2>
              <div className="gold-divider mx-auto mt-4 w-24" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card-luxury p-6 text-center"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mx-auto mb-4">
                    <Icon size={24} className="text-gold-400" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{value.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-gradient-to-b from-black to-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gold-500 text-xs tracking-widest uppercase font-medium mb-3">
                The People
              </p>
              <h2 className="section-title">Meet Our Team</h2>
              <div className="gold-divider mx-auto mt-4 w-24" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="card-luxury p-6 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-gold-500/20 border-2 border-gold-500/40 flex items-center justify-center text-gold-400 font-bold text-2xl mx-auto mb-4">
                  {member.initials}
                </div>
                <h3 className="text-white font-semibold text-lg mb-1">{member.name}</h3>
                <p className="text-gold-400 text-sm mb-3">{member.role}</p>
                <div className="gold-divider mb-3" />
                <p className="text-gray-400 text-sm leading-relaxed">{member.description}</p>
              </motion.div>
            ))}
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
              Let's Work Together
            </h2>
            <p className="text-gray-300 mb-8">
              Ready to elevate your brand with premium packaging? Get in touch with our team today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-gold inline-flex items-center gap-2">
                Contact Us <ArrowRight size={16} />
              </Link>
              <Link to="/products" className="btn-outline-white">
                View Products
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
