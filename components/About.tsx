'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, BrainCircuit, Rocket } from 'lucide-react';

const coreValues = [
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    description: "MS in Computer Science with a perfect 4.0 GPA from CSULB.",
    accent: "from-indigo-500 to-indigo-600"
  },
  {
    icon: Code2,
    title: "Systems Architect",
    description: "Specialized in distributed systems, real-time communication protocols, and high-performance microservices.",
    accent: "from-cyan-500 to-cyan-600"
  },
  {
    icon: BrainCircuit,
    title: "AI Specialist",
    description: "Deep expertise in MLOps, Computer Vision, and Generative AI to solve complex industry challenges.",
    accent: "from-violet-500 to-violet-600"
  },
  {
    icon: Rocket,
    title: "Production Ready",
    description: "Experienced in deploying robust systems for scale, from warehouse robotics to autonomous vehicles.",
    accent: "from-emerald-500 to-emerald-600"
  }
];

export default function About() {
  return (
    <section id="about" className="py-28 relative section-glow">
      {/* Background orb */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-violet-500/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6">About <span className="text-gradient">Me</span></h2>
            <div className="space-y-5 text-foreground/70 font-medium leading-relaxed text-[15px]">
              <p>
                I am a lifelong problem solver who thrives at the intersection of AI and Systems Engineering.
                My journey spans from developing deep learning models for autonomous vehicles for Waymo(TCS)
                to architecting real-time robotic control systems at Universal Robotics.
              </p>
              <p>
                As a Master&apos;s graduate with a 4.0 GPA, I combine rigorous theoretical foundations with
                pragmatic execution. My work consistently focuses on bridging the gap between cutting-edge
                algorithms and production-scale infrastructure.
              </p>
              <div className="pt-6 grid grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white/[0.04] border border-indigo-500/15 backdrop-blur-sm hover:border-indigo-500/30 transition-colors">
                  <div className="text-4xl font-black text-indigo-400">4+</div>
                  <div className="text-sm font-semibold text-foreground/80 mt-1">Years Experience</div>
                </div>
                <div className="p-5 rounded-2xl bg-white/[0.04] border border-indigo-500/15 backdrop-blur-sm hover:border-indigo-500/30 transition-colors">
                  <div className="text-4xl font-black text-indigo-400">15+</div>
                  <div className="text-sm font-semibold text-foreground/80 mt-1">Deployments</div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {coreValues.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-3xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-2xl hover:border-indigo-500/30 transition-all duration-500 hover:bg-white/[0.06] group hover:shadow-xl hover:shadow-indigo-500/[0.05]"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${value.accent} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <value.icon size={22} />
                </div>
                <h3 className="text-lg font-bold mb-2 text-foreground/90">{value.title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed font-medium">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
