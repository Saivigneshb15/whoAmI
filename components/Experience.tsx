'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site';

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative section-glow">
      {/* Background orb */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Professional <span className="text-gradient">Journey</span></h2>
          <p className="text-foreground/60 font-medium max-w-2xl mx-auto text-[15px]">
            A chronological look at my industry experience building AI systems, 
            distributed backends, and full-stack platforms.
          </p>
        </div>

        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-indigo-500/20 before:to-transparent">
          {siteConfig.experiences.map((exp, idx) => (
            <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              {/* Dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-indigo-500/20 bg-[#0a0a1a] shadow-lg shadow-indigo-500/10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Briefcase size={16} className="text-indigo-400" />
              </div>
              
              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="w-[calc(100%-4rem)] md:w-[45%] p-6 rounded-3xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-2xl shadow-sm hover:border-indigo-500/25 hover:bg-white/[0.05] transition-all duration-500 hover:shadow-xl hover:shadow-indigo-500/[0.05]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-foreground/95">{exp.role}</h3>
                    <div className="text-indigo-400 font-bold text-sm">{exp.company}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-foreground/50 uppercase tracking-wider">
                      <Calendar size={11} /> {exp.period}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-foreground/50 justify-end mt-1">
                      <MapPin size={11} /> {exp.location}
                    </div>
                  </div>
                </div>
                
                <ul className="space-y-2.5">
                  {exp.points.map((point, pIdx) => (
                    <li key={pIdx} className="text-[13px] text-foreground/60 leading-relaxed font-medium flex gap-3">
                      <span className="mt-[7px] shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-500/60" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
