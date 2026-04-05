'use client';

import { motion } from 'motion/react';
import { Linkedin } from 'lucide-react';

const team = [
  {
    name: 'Alex Chen',
    role: 'Lead Data Analyst',
    domain: 'Power BI',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    bio: 'Expert in DAX and data modeling with 8+ years of enterprise BI experience.'
  },
  {
    name: 'Sarah Jenkins',
    role: 'Full Stack Engineer',
    domain: 'Next.js / MERN',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    bio: 'Architecting scalable web platforms and leading frontend development.'
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Mobile Developer',
    domain: 'Flutter',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
    bio: 'Building beautiful, performant cross-platform applications.'
  },
  {
    name: 'Emily Wong',
    role: 'Backend Specialist',
    domain: 'Node.js / MongoDB',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400',
    bio: 'Designing robust APIs and optimizing database performance.'
  }
];

export function Team() {
  return (
    <section id="team" className="py-28 relative bg-base-200">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="badge badge-lg bg-base-100 border-base-300 font-bold mb-6"
          >
            Our People
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-base-content"
          >
            Meet the Experts
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-base-content/80"
          >
            Our multi-disciplinary team combines deep technical knowledge with creative problem-solving.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card bg-base-100 border-2 border-base-content shadow-[8px_8px_0_0_var(--color-base-content)] hover:shadow-[4px_4px_0_0_var(--color-base-content)] hover:translate-x-1 hover:translate-y-1 transition-all duration-300 group"
            >
              <figure className="relative border-b-2 border-base-content m-0 aspect-[4/5] object-cover">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* LinkedIn overlay on hover */}
                <div className="absolute inset-0 bg-base-content/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-0 right-0 flex justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <a href="#" className="btn btn-primary btn-sm rounded-box shadow-[2px_2px_0_0_var(--color-base-100)]">
                    <Linkedin size={16} /> Connect
                  </a>
                </div>
              </figure>

              <div className="card-body p-5">
                <h2 className="card-title text-xl font-bold text-base-content mb-0">{member.name}</h2>
                <div className="text-primary font-bold text-sm mb-2">{member.role}</div>
                <div className="badge badge-neutral mb-3 font-bold text-xs">{member.domain}</div>
                <p className="text-base-content/70 text-sm">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
