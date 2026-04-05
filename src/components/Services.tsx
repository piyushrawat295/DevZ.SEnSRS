'use client';

import { motion } from 'motion/react';
import { BarChart4, Globe2, Smartphone } from 'lucide-react';

const services = [
  {
    id: 'analytics',
    title: 'Data Analytics',
    description: 'Transform raw data into actionable insights with advanced Power BI dashboards and predictive modeling.',
    icon: BarChart4,
    color: 'text-secondary',
    bg: 'bg-secondary/20',
    features: ['Interactive Dashboards', 'Data Warehousing', 'Predictive Analytics', 'Real-time Reporting']
  },
  {
    id: 'web',
    title: 'Web Development',
    description: 'Scalable, high-performance web applications built with modern frameworks like Next.js and the MERN stack.',
    icon: Globe2,
    color: 'text-primary',
    bg: 'bg-primary/20',
    features: ['Custom Web Apps', 'SaaS Platforms', 'E-commerce Solutions', 'API Development']
  },
  {
    id: 'mobile',
    title: 'Mobile Apps',
    description: 'Cross-platform mobile experiences that feel native, built efficiently with Flutter for iOS and Android.',
    icon: Smartphone,
    color: 'text-accent',
    bg: 'bg-accent/20',
    features: ['iOS & Android Apps', 'Cross-platform UI', 'App Store Deployment', 'Mobile Backend']
  }
];

export function Services() {
  return (
    <section id="services" className="py-28 relative bg-base-200">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="badge badge-lg bg-base-100 border-base-300 font-bold mb-6"
          >
            What we do
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-base-content"
          >
            Our Core Domains
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-base-content/80"
          >
            Specialized expertise across three key pillars of modern software development.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="card bg-base-100 border-2 border-base-content shadow-[8px_8px_0_0_var(--color-base-content)] hover:shadow-[4px_4px_0_0_var(--color-base-content)] hover:translate-x-1 hover:translate-y-1 transition-all duration-300"
              >
                <div className="card-body">
                  <div className={`w-16 h-16 rounded-box ${service.bg} border-2 border-base-content flex items-center justify-center mb-4`}>
                    <Icon className={service.color} size={32} />
                  </div>

                  <h2 className="card-title text-2xl font-bold text-base-content mb-2">{service.title}</h2>
                  <p className="text-base-content/80 mb-6 flex-grow-0">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mt-4">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-base-content font-bold">
                        <div className="w-2 h-2 bg-base-content rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
