'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/config/site';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={cn(
          "w-full max-w-5xl flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500",
          isScrolled
            ? "bg-[#0a0a1a]/70 backdrop-blur-2xl border border-white/[0.06] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]"
            : "bg-transparent"
        )}
      >
        <div className="text-lg font-bold tracking-tight">
          Vignesh Batchu<span className="text-indigo-400">.</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {siteConfig.navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-foreground/50 hover:text-indigo-400 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="text-foreground/50 hover:text-indigo-400 transition-colors">
            <Github size={18} />
          </a>
          <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className="text-foreground/50 hover:text-indigo-400 transition-colors">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${siteConfig.email}`} className="bg-indigo-500 text-white px-5 py-1.5 rounded-full text-sm font-medium hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-500/25">
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-indigo-400"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </motion.div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 top-20 bg-[#050510]/95 backdrop-blur-2xl z-40 md:hidden flex flex-col items-center justify-center gap-8"
          >
            {siteConfig.navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-bold hover:text-indigo-400 transition-colors"
              >
                {item.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
