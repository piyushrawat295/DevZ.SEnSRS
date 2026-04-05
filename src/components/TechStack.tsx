'use client';

import { motion } from 'motion/react';
import { Database, Layout, Server, Smartphone, BarChart, Cloud } from 'lucide-react';

const technologies = [
  { name: 'Power BI', category: 'Analytics', icon: BarChart, color: 'text-warning' },
  { name: 'Next.js', category: 'Frontend', icon: Layout, color: 'text-base-content' },
  { name: 'React', category: 'Frontend', icon: Layout, color: 'text-info' },
  { name: 'Node.js', category: 'Backend', icon: Server, color: 'text-success' },
  { name: 'MongoDB', category: 'Database', icon: Database, color: 'text-success' },
  { name: 'Flutter', category: 'Mobile', icon: Smartphone, color: 'text-info' },
  { name: 'Dart', category: 'Mobile', icon: Smartphone, color: 'text-info' },
  { name: 'SQL Server', category: 'Database', icon: Database, color: 'text-error' },
  { name: 'Express', category: 'Backend', icon: Server, color: 'text-base-content/70' },
  { name: 'Azure', category: 'Cloud', icon: Cloud, color: 'text-info' },
];

export function TechStack() {
  return (
    <section id="tech" className="py-28 relative bg-base-200">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="badge badge-lg bg-base-100 border-base-300 font-bold mb-6"
          >
            Our Stack
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-base-content"
          >
            Technologies We Use
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-base-content/80"
          >
            Modern, enterprise-grade technologies to build robust and scalable solutions.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-5 max-w-5xl mx-auto">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="card bg-base-100 border-2 border-base-content shadow-[4px_4px_0_0_var(--color-base-content)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-300 items-center justify-center p-6 gap-3"
              >
                <div className="grayscale hover:grayscale-0 transition-all duration-300">
                  <Icon className={tech.color} size={32} />
                </div>
                <div className="text-center">
                  <div className="font-bold text-base-content">{tech.name}</div>
                  <div className="badge badge-sm badge-outline mt-1 font-bold">{tech.category}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
