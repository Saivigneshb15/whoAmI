'use client';

import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, FileText, Code2, Sparkles, Binary } from 'lucide-react';
import Image from 'next/image';
import { siteConfig } from '@/config/site';

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Interactive Cursor Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-[100px] z-30 opacity-50"
        style={{
          background: `radial-gradient(600px circle at ${springX}px ${springY}px, rgba(129, 140, 248, 0.12), transparent 80%)`,
        }}
      />

      {/* Decorative Aurora Orbs */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px]" style={{ animationDelay: '3s' }} />
      
      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 w-fit px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-sm"
            >
              <Sparkles size={14} className="animate-pulse" />
              {siteConfig.role}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="text-base md:text-lg font-bold tracking-widest text-muted/80 mb-2">I AM</div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1]">
                <span className="text-gradient drop-shadow-2xl">{siteConfig.name.toUpperCase()}</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-xl text-lg md:text-xl text-foreground/70 font-medium leading-relaxed mt-2"
            >
              {siteConfig.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mt-6"
            >
              <a 
                href="#projects" 
                className="group flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98]"
              >
                Explore Projects
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href={siteConfig.resume} 
                className="flex items-center justify-center gap-2 bg-white/[0.05] border border-white/10 px-8 py-4 rounded-2xl font-bold hover:bg-white/[0.1] hover:border-white/20 transition-all"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={18} />
                Download CV
              </a>
            </motion.div>

            {/* Technical Skill Tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 flex flex-wrap gap-3 border-t border-white/10 pt-8"
            >
              {[
                { label: "Full Stack", color: "from-indigo-500/20 to-indigo-500/5", text: "text-indigo-300", border: "border-indigo-500/20" },
                { label: "Gen AI", color: "from-cyan-500/20 to-cyan-500/5", text: "text-cyan-300", border: "border-cyan-500/20" },
                { label: "ML", color: "from-emerald-500/20 to-emerald-500/5", text: "text-emerald-300", border: "border-emerald-500/20" },
                { label: "Agentic AI", color: "from-violet-500/20 to-violet-500/5", text: "text-violet-300", border: "border-violet-500/20" }
              ].map((item) => (
                <div key={item.label} className={`px-4 py-2 rounded-xl bg-gradient-to-r ${item.color} border ${item.border} backdrop-blur-sm`}>
                  <span className={`text-xs font-mono font-bold uppercase tracking-wider ${item.text}`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Picture / Graphic Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative flex justify-center items-center lg:justify-end"
          >
            {/* Geometric Technical Decor */}
            <div className="absolute -z-10 w-80 h-80 border border-indigo-500/15 rounded-full animate-spin-slow" />
            <div className="absolute -z-10 w-[90%] h-[90%] border-dashed border border-cyan-500/10 rounded-full animate-reverse-spin" />
            
            <div className="absolute top-0 right-0 p-4 border border-indigo-500/20 rounded-xl bg-white/[0.03] backdrop-blur-xl -rotate-6 z-20 hidden md:block hover:rotate-0 transition-transform">
               <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  LIVE_MODE
               </div>
            </div>
            
            <div className="absolute bottom-10 left-0 p-4 border border-cyan-500/20 rounded-xl bg-white/[0.03] backdrop-blur-xl rotate-12 z-20 hidden md:block hover:rotate-0 transition-transform">
               <div className="flex items-center gap-2 text-xs font-mono font-bold text-indigo-400">
                  <Binary size={14} />
                  01101010 0110
               </div>
            </div>

            {/* Profile Picture Wrapper */}
            <div className="relative z-40 w-[320px] h-[400px] md:w-[460px] md:h-[600px] rounded-3xl overflow-hidden border border-indigo-500/20 group shadow-2xl shadow-indigo-500/10">
              <Image 
                src={siteConfig.hero.image} 
                alt={siteConfig.name}
                fill
                sizes="(max-width: 768px) 320px, 460px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              {/* Technical Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-transparent opacity-50 pointer-events-none" />
              <div className="absolute inset-0 border-[10px] border-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>

            {/* Floating Icons */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -top-10 right-20 w-16 h-16 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-indigo-500/20 flex items-center justify-center shadow-2xl"
            >
              <Code2 size={24} className="text-indigo-400" />
            </motion.div>
          </motion.div>
        
        </div>
      </div>
    </section>
  );
}
