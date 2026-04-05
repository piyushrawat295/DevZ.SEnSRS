'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Code2 } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Tech', href: '#tech' },
    { name: 'Team', href: '#team' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-base-200/95 backdrop-blur-md border-b-2 border-base-300 shadow-sm'
          : 'bg-transparent py-4'
      }`}
    >
      {/* Container slightly wider for standard navbar feel */}
      <div className="container mx-auto px-6 md:px-12 ">
        <div className="navbar p-0 min-h-0">
          <div className="navbar-start">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-box bg-primary flex items-center justify-center text-primary-content shadow-sm transition-transform group-hover:-translate-y-1 group-hover:shadow-[4px_4px_0_0_var(--color-base-content)]">
                <Code2 size={22} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-base-content">
                DevZ
              </span>
            </a>
          </div>

          <div className="navbar-center hidden md:flex">
            <ul className="menu menu-horizontal px-1 gap-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-base-content hover:text-primary font-bold">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="navbar-end hidden md:flex">
             {/* Native DaisyUI Button */}
            <a href="#contact" className="btn btn-neutral rounded-box shadow-sm hover:shadow-[4px_4px_0_0_var(--color-primary)] transition-all">
              Let&apos;s Talk
            </a>
          </div>

          <div className="navbar-end flex md:hidden">
            <button
              className="btn btn-square btn-ghost"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden absolute top-full left-0 right-0 bg-base-200 border-b-2 border-base-300 shadow-lg overflow-hidden"
          >
            <ul className="menu p-6 gap-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-bold py-4"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="mt-4">
                <a
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn btn-primary rounded-box w-full shadow-[4px_4px_0_0_var(--color-base-content)] hover:shadow-none transition-all"
                >
                  Let&apos;s Talk
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
