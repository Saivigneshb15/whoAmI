'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Database, Cpu, Layers, Server } from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/config/site';

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative section-glow">
      {/* Background orb */}
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-cyan-500/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
            <p className="text-foreground/60 font-medium max-w-xl text-[15px]">
              A selection of my work across Distributed Systems, AI Engineering, and Full Stack Development.
              Focused on performance, scalability, and measurable real-world impact.
            </p>
          </div>
          <a href={siteConfig.links.github} className="flex items-center gap-2 text-indigo-400 font-bold hover:gap-3 transition-all text-sm">
            See All Archive <ExternalLink size={16} />
          </a>
        </div>

        <div className="space-y-24">
          {siteConfig.projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={cn(
                "group flex flex-col gap-8 items-center",
                idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              )}
            >
              {/* Visual/Image Placeholder */}
              <div className="w-full lg:w-1/2 aspect-video bg-white/[0.02] rounded-3xl border border-white/[0.06] overflow-hidden relative backdrop-blur-2xl hover:border-indigo-500/20 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-cyan-500/5 p-8 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/[0.04] shadow-lg border border-white/[0.08] flex flex-col items-center gap-2 hover:bg-white/[0.08] transition-colors backdrop-blur-sm">
                      <Cpu className="text-indigo-400" size={24} />
                      <span className="text-[10px] uppercase font-bold tracking-tighter text-foreground/50">Core Compute</span>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.04] shadow-lg border border-white/[0.08] flex flex-col items-center gap-2 hover:bg-white/[0.08] transition-colors backdrop-blur-sm">
                      <Database className="text-cyan-400" size={24} />
                      <span className="text-[10px] uppercase font-bold tracking-tighter text-foreground/50">Data Persistence</span>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.04] shadow-lg border border-white/[0.08] flex flex-col items-center gap-2 hover:bg-white/[0.08] transition-colors backdrop-blur-sm">
                      <Server className="text-emerald-400" size={24} />
                      <span className="text-[10px] uppercase font-bold tracking-tighter text-foreground/50">Orchestrator</span>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.04] shadow-lg border border-white/[0.08] flex flex-col items-center gap-2 hover:bg-white/[0.08] transition-colors backdrop-blur-sm">
                      <Layers className="text-orange-400" size={24} />
                      <span className="text-[10px] uppercase font-bold tracking-tighter text-foreground/50">Edge Fleet</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <div className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">{project.subtitle}</div>
                  <h3 className="text-3xl font-bold group-hover:text-indigo-400 transition-colors text-foreground/95">{project.title}</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-wider block mb-1">Impact</span>
                    <p className="font-semibold text-lg text-foreground/90">{project.impact}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-wider block mb-1">Architecture</span>
                    <p className="text-sm text-foreground/60 font-medium italic">{project.architecture}</p>
                  </div>
                  <p className="text-foreground/60 font-medium text-sm leading-relaxed">
                    <span className="text-foreground/90 font-bold">Problem:</span> {project.problem}
                  </p>
                  <p className="text-foreground/60 font-medium text-sm leading-relaxed">
                    <span className="text-foreground/90 font-bold">Contribution:</span> {project.contribution}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-xs font-bold text-foreground/60 hover:text-indigo-300 hover:border-indigo-500/30 transition-all">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-2">
                  {project.links?.github && (
                    <a href={project.links.github} className="flex items-center gap-2 text-sm font-bold bg-white/90 text-[#050510] px-5 py-2.5 rounded-xl hover:bg-white transition-colors">
                      <Github size={16} /> Code
                    </a>
                  )}
                  {project.links?.demo && (
                    <a href={project.links.demo} className="flex items-center gap-2 text-sm font-bold border border-white/10 px-5 py-2.5 rounded-xl hover:bg-white/[0.05] transition-colors">
                      <ExternalLink size={16} /> Case Study
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
