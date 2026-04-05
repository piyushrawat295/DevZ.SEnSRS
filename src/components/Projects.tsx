'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const categories = ['All', 'Analytics', 'Web', 'Mobile'];

const projects = [
  {
    id: 1,
    title: 'FinTech Dashboard',
    category: 'Analytics',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    description: 'Real-time financial analytics dashboard built with Power BI for a leading bank.',
    tags: ['Power BI', 'DAX', 'SQL Server'],
    metric: '+40% faster insights',
    users: '10K users'
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    category: 'Web',
    image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800',
    description: 'High-conversion MERN stack e-commerce platform with real-time inventory.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    metric: '+65% conversion rate',
    users: '25K users'
  },
  {
    id: 3,
    title: 'HealthTrack App',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&q=80&w=800',
    description: 'Cross-platform fitness tracking application with IoT device integration.',
    tags: ['Flutter', 'Dart', 'Firebase'],
    metric: '4.8★ rating',
    users: '50K downloads'
  },
  {
    id: 4,
    title: 'SaaS Admin Portal',
    category: 'Web',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800',
    description: 'Next.js based administrative portal for a B2B software company.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    metric: '99.9% uptime',
    users: '5K teams'
  },
  {
    id: 5,
    title: 'Retail Sales Analytics',
    category: 'Analytics',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    description: 'Comprehensive retail performance analysis and predictive forecasting.',
    tags: ['Power BI', 'Python', 'Azure'],
    metric: '+30% revenue growth',
    users: '8K stores'
  },
  {
    id: 6,
    title: 'Delivery Rider App',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=800',
    description: 'Real-time location tracking and order management app for delivery riders.',
    tags: ['Flutter', 'Google Maps API', 'Node.js'],
    metric: '2x faster delivery',
    users: '15K riders'
  }
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter(
    (project) => activeCategory === 'All' || project.category === activeCategory
  );

  return (
    <section id="projects" className="py-28 relative bg-base-200">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="badge badge-lg bg-base-100 border-base-300 font-bold mb-6"
            >
              Portfolio
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-6 text-base-content"
            >
              Featured Work
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-base-content/80"
            >
              Explore our recent projects across data analytics, web platforms, and mobile applications.
            </motion.p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`btn ${
                  activeCategory === category
                    ? 'btn-primary'
                    : 'btn-outline bg-base-100'
                } rounded-box`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="card bg-base-100 border-2 border-base-content shadow-[8px_8px_0_0_var(--color-base-content)] group hover:shadow-[4px_4px_0_0_var(--color-base-content)] hover:translate-x-1 hover:translate-y-1 transition-all duration-300"
              >
                <figure className="relative border-b-2 border-base-content m-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-base-content/10 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                     <button className="btn btn-primary rounded-box shadow-[4px_4px_0_0_var(--color-base-100)]">
                        Case Study <ArrowUpRight size={18} />
                     </button>
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-4 left-4 badge badge-neutral font-bold rounded-box">
                    {project.category}
                  </div>
                </figure>

                <div className="card-body">
                  <h2 className="card-title text-xl font-bold text-base-content group-hover:text-primary transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-base-content/80 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="card-actions justify-start">
                    {project.tags.map((tag, i) => (
                      <div key={i} className="badge badge-outline border-base-content/30 text-xs font-bold text-base-content">
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
