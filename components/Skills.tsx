'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cloud, Database, Cpu, Globe, Server, Zap, Code2, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/config/site';

const iconMap = {
  Brain,
  Cloud,
  Database,
  Cpu,
  Globe,
  Server,
  Zap,
  Code2,
  ShieldCheck
};

const accentColors = [
  "from-indigo-500 to-indigo-600",
  "from-cyan-500 to-cyan-600",
  "from-violet-500 to-violet-600",
  "from-emerald-500 to-emerald-600",
  "from-blue-500 to-blue-600",
  "from-amber-500 to-amber-600",
  "from-rose-500 to-rose-600",
  "from-teal-500 to-teal-600",
  "from-fuchsia-500 to-fuchsia-600",
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative overflow-hidden section-glow">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/8 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-500/6 blur-[120px] rounded-full pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 text-indigo-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-4"
          >
            <Cpu size={14} /> Technology Stack // Core Expertise
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">
            Technical <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-foreground/60 font-medium max-w-2xl text-[15px] leading-relaxed">
            A comprehensive overview of my technical expertise, ranging from Generative AI 
            and Computer Vision to High-Performance Backend Systems and Cloud Infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon as keyof typeof iconMap] || Brain;
            const accent = accentColors[idx % accentColors.length];
            
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative p-8 rounded-[2rem] bg-white/[0.03] border border-white/[0.06] backdrop-blur-2xl hover:border-indigo-500/25 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/[0.05] hover:bg-white/[0.05] flex flex-col gap-6"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${accent} flex items-center justify-center text-white group-hover:scale-110 transition-all duration-500 shadow-lg`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-foreground/90">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="px-3 py-1.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-[11px] font-bold text-foreground/60 hover:text-indigo-300 hover:border-indigo-500/30 transition-all hover:bg-indigo-500/10 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
