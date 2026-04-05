'use client';

import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export function CTA() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-base-200">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <div className="card bg-base-100 border-2 border-base-content shadow-[16px_16px_0_0_var(--color-base-content)] p-10 md:p-16 text-center">
            <div className="w-16 h-16 mx-auto bg-primary border-2 border-base-content shadow-[4px_4px_0_0_var(--color-base-content)] rounded-box flex items-center justify-center mb-8">
              <Sparkles className="text-primary-content" size={32} />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-base-content">
              Ready to construct your vision?
            </h2>
            <p className="text-xl text-base-content/80 mb-12 max-w-2xl mx-auto">
              We help startups and businesses build scalable digital products, pixel by pixel.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:hello@devz.sensrs"
                className="btn btn-primary btn-lg rounded-box shadow-[4px_4px_0_0_var(--color-base-content)] hover:shadow-none hover:translate-y-1 transition-all w-full sm:w-auto font-bold"
              >
                Contact Us <ArrowRight size={20} />
              </a>
              <a
                href="#services"
                className="btn btn-outline btn-lg bg-base-100 rounded-box shadow-[4px_4px_0_0_var(--color-base-content)] hover:shadow-none hover:translate-y-1 hover:bg-base-200 transition-all w-full sm:w-auto font-bold"
              >
                Explore Services
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
