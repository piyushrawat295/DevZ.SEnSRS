'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-base-200">
      {/* Anime Background Image */}
      <div className="absolute inset-0 opacity-40 mix-blend-multiply">
        <img
          src="/images/anime-bg.png"
          alt="Premium Anime Landscape"
          className="w-full h-full object-cover object-bottom"
        />
      </div>

      {/* Warm overlay for text clarity */}
      <div className="absolute inset-0 bg-gradient-to-b from-base-200/50 via-transparent to-base-200" />

      <div className="container relative z-10 mx-auto px-6 md:px-12 pt-32 pb-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="badge badge-lg bg-base-100 border-base-content/20 text-primary uppercase font-bold tracking-wider mb-6 shadow-sm py-4 px-6 gap-2"
          >
            <span className="w-2 h-2 bg-primary rounded-full" />
            FULL-STACK PRODUCT ENGINEERING
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-base-content mb-6 drop-shadow-sm"
          >
            The fastest team to build your<br/>digital products
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-lg md:text-xl text-base-content/80 font-medium max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            We design, build, and scale high-performance web and mobile applications with modern technologies.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
          >
            {/* Native DaisyUI retro buttons */}
            <a
              href="#contact"
              className="btn btn-primary btn-lg rounded-box shadow-[4px_4px_0_0_var(--color-base-content)] hover:shadow-none hover:translate-y-1 transition-all w-full sm:w-auto font-bold"
            >
              Start your project <ArrowRight size={20} />
            </a>
            <a
              href="#work"
              className="btn btn-outline btn-lg rounded-box bg-base-100 shadow-[4px_4px_0_0_var(--color-base-content)] hover:shadow-none hover:bg-base-200 hover:text-base-content hover:translate-y-1 transition-all w-full sm:w-auto font-bold"
            >
              View our work
            </a>
          </motion.div>

          {/* Micro text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-sm text-base-content/50 font-medium"
          >
            Trusted by startups & growing teams
          </motion.p>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-base-200 to-transparent" />
    </section>
  );
}
