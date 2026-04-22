'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ExternalLink, Microscope, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/config/site';

export default function Research() {
  return (
    <section id="research" className="py-28 relative overflow-hidden section-glow">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-indigo-600/8 blur-[150px] rounded-full pointer-events-none" />

      <div className="container max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-[0.3em] mb-4"
          >
            <Microscope size={14} /> Publication // NeurIPS Research
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter">
            Research <span className="text-gradient">Publication</span>
          </h2>
        </div>

        {/* The Massive Unified Paper Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[3rem] overflow-hidden border border-white/[0.08] bg-white/[0.03] backdrop-blur-3xl shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[700px]">
            
            {/* Left Column: Metadata (40%) */}
            <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/[0.06]">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
                    NeurIPS 2023
                  </span>
                  <div className="flex items-center gap-1 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                    <ShieldCheck size={12} /> Verified Peer-Review
                  </div>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-6 text-foreground/95">
                  {siteConfig.research.title}
                </h3>

                <p className="text-foreground/60 font-medium leading-relaxed italic mb-10">
                  &ldquo;{siteConfig.research.abstract}&rdquo;
                </p>

                <div className="grid grid-cols-2 gap-8 py-8 border-t border-white/[0.06]">
                  {siteConfig.research.specs.map((spec) => (
                    <div key={spec.label}>
                      <div className="text-[10px] uppercase font-bold text-foreground/40 tracking-widest mb-1">{spec.label}</div>
                      <div className="text-base font-bold text-indigo-400 leading-tight">{spec.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex flex-wrap gap-4">
                <a 
                  href={siteConfig.research.pdf} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-600 transition-all hover:scale-[1.02] shadow-xl shadow-indigo-500/20"
                >
                  <FileText size={20} /> Open PDF
                </a>
                <a 
                  href={siteConfig.research.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] px-6 py-4 rounded-2xl font-bold hover:bg-white/[0.08] transition-colors"
                >
                  <ExternalLink size={18} /> Publisher Platform
                </a>
              </div>
            </div>

            {/* Right Column: PDF Viewer (60%) */}
            <div className="lg:col-span-7 bg-neutral-950/50 relative overflow-hidden group">
              {/* Header UI */}
              <div className="absolute top-0 inset-x-0 h-10 bg-neutral-900/90 backdrop-blur-md border-b border-white/[0.06] z-20 flex items-center px-6 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                </div>
                <div className="flex-1 text-center font-mono text-[9px] text-foreground/30 truncate px-4">
                  vignesh/research/publications/{siteConfig.research.pdf.split('/').pop()}
                </div>
              </div>

              <div className="h-[600px] lg:h-full w-full pt-10">
                <iframe 
                  src={`${siteConfig.research.pdf}#toolbar=0&navpanes=0`}
                  className="w-full h-full border-none opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                  title="Research Paper Preview"
                />
              </div>

              {/* Technical Overlays */}
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent z-10 pointer-events-none" />
              
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
                <div className="px-4 py-2 rounded-full bg-indigo-500/10 backdrop-blur-md border border-indigo-500/30 text-[10px] font-bold text-indigo-400 animate-pulse">
                  PREVIEW_MODE // SCROLL_TO_READ
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
