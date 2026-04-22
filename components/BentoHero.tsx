'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  FileText, 
  Github, 
  Linkedin, 
  Terminal, 
  Binary, 
  Cpu, 
  Globe, 
  Zap,
  Activity
} from 'lucide-react';
import Image from 'next/image';
import { siteConfig } from '@/config/site';

export default function BentoHero() {
  return (
    <section className="relative pt-24 pb-12 overflow-hidden px-6">
      <div className="container max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-none md:grid-rows-4 gap-4 h-auto md:h-[800px]">
          
          {/* Main Title & Catchy Intro Tile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-3 md:row-span-2 glass rounded-3xl p-8 md:p-12 flex flex-col justify-between group overflow-hidden relative"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[100px] group-hover:bg-primary/30 transition-colors" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-500/80">System.Online</span>
              </div>
              
              <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.85] mb-6">
                <span className="block">ARCHITECTING</span>
                <span className="text-gradient">INTELLIGENCE</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted font-medium max-w-2xl leading-relaxed">
                {siteConfig.hero.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
               <a 
                href="#projects" 
                className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-2xl font-bold hover:shadow-[0_0_30px_rgba(129,140,248,0.5)] transition-all"
              >
                View Systems <ArrowRight size={20} />
              </a>
              <a 
                href={siteConfig.resume} 
                className="flex items-center gap-2 glass px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={20} /> Download CV
              </a>
            </div>
          </motion.div>

          {/* Profile Tile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-1 md:row-span-2 glass rounded-3xl overflow-hidden relative group"
          >
            <Image 
              src={siteConfig.hero.image} 
              alt={siteConfig.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.2] contrast-[1.1]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-2xl font-black tracking-tight">{siteConfig.name}</div>
              <div className="text-xs font-bold text-primary tracking-widest uppercase mt-1">{siteConfig.role}</div>
            </div>
          </motion.div>

          {/* Real-time Status Tile */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-1 md:row-span-1 glass rounded-3xl p-6 flex flex-col justify-between border-emerald-500/10"
          >
            <div className="flex justify-between items-start">
              <Activity className="text-emerald-500" size={24} />
              <div className="text-[10px] font-bold text-muted uppercase tracking-widest">Active_Node</div>
            </div>
            <div>
               <div className="text-sm font-mono text-emerald-400 font-bold mb-1">STABLE // LATENCY 12ms</div>
               <div className="text-xs text-muted font-medium">Monitoring real-time AI inference at the edge.</div>
            </div>
          </motion.div>

          {/* Tech Stack Horizontal Tile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 md:row-span-1 glass rounded-3xl p-6 flex flex-col justify-between group"
          >
            <div className="flex items-center gap-2 mb-4">
              <Cpu size={20} className="text-indigo-400" />
              <div className="text-xs font-bold uppercase tracking-widest text-muted">Core.Engine</div>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Python", "FastAPI", "PyTorch", "Next.js", "Docker", "AWS"].map(tech => (
                <span key={tech} className="px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-[10px] font-bold text-muted group-hover:border-indigo-500/30 transition-colors">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-4 text-[10px] font-mono text-indigo-400/60 uppercase tracking-widest">Architecting scalable backends</div>
          </motion.div>

          {/* Social / Connect Tile */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="md:col-span-1 md:row-span-1 glass rounded-3xl p-6 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <Globe className="text-cyan-400" size={24} />
              <div className="text-[10px] font-bold text-muted uppercase tracking-widest">Network</div>
            </div>
            <div className="flex gap-4">
              <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-xl border border-white/5 hover:border-cyan-500/50 hover:text-cyan-400 transition-all">
                <Github size={20} />
              </a>
              <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-xl border border-white/5 hover:border-cyan-500/50 hover:text-cyan-400 transition-all">
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${siteConfig.email}`} className="p-3 bg-white/5 rounded-xl border border-white/5 hover:border-cyan-500/50 hover:text-cyan-400 transition-all">
                <Zap size={20} />
              </a>
            </div>
          </motion.div>

          {/* Stats Tile 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="md:col-span-1 md:row-span-1 glass rounded-3xl p-6 flex flex-col justify-center items-center text-center group hover:bg-primary/5 transition-colors"
          >
            <div className="text-4xl font-black text-primary mb-1 group-hover:scale-110 transition-transform">4+</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-muted">Years Experience</div>
          </motion.div>

          {/* Stats Tile 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="md:col-span-1 md:row-span-1 glass rounded-3xl p-6 flex flex-col justify-center items-center text-center group hover:bg-accent/5 transition-colors border-accent/10"
          >
            <div className="text-4xl font-black text-accent mb-1 group-hover:scale-110 transition-transform">15+</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-muted">Live Deployments</div>
          </motion.div>

          {/* Terminal / Live View Tile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="md:col-span-2 md:row-span-1 glass rounded-3xl p-6 font-mono text-[10px] relative overflow-hidden group"
          >
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
               <Terminal size={14} className="text-primary" />
               <span className="text-muted">VIGNESH@PORTFOLIO:~$ cat mission.log</span>
            </div>
            <div className="text-indigo-300">
               {">"} Initializing talent protocol... <br/>
               {">"} Specialization: Agentic RAG / Distributed MLOps <br/>
               {">"} Goal: Deliver production-scale intelligence. <br/>
               {">"} _ <span className="animate-pulse">|</span>
            </div>
            <div className="absolute bottom-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <Binary size={100} />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
