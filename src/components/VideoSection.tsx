'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function VideoSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1.02, 1]);

  return (
    <section 
      ref={containerRef} 
      className="w-full relative pt-12 pb-0 md:pt-16 overflow-hidden flex flex-col items-center justify-center bg-base-100 min-h-[auto] md:min-h-[80vh]"
    >
      {/* Catchy Header */}
      <div className="container mx-auto px-6 md:px-12 mb-8 md:mb-12 text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-base-200 border border-base-300 text-sm font-bold text-base-content/70 mb-6 uppercase tracking-wider shadow-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          The Workshop
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-5xl font-black text-base-content tracking-tight leading-tight"
        >
          Not just an agency.<br/>An extension of your team.
        </motion.h2>
      </div>

      {/* Edge-to-Edge Video */}
      <motion.div 
        style={{ scale }} 
        className="w-full h-auto origin-center relative z-10 rounded-none overflow-hidden"
      >
        <video
          src="/images/Simple_Working_Animation_Generated.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full max-h-[50vh] md:max-h-[65vh] object-cover block mix-blend-multiply opacity-90"
        />
      </motion.div>
    </section>
  );
}
