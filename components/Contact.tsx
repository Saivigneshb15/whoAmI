'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Linkedin, Github, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "");
    formData.append("subject", `New Portfolio Message from ${formData.get('name')}`);
    formData.append("from_name", "Portfolio Contact");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setErrorMessage(data.message || "Something went wrong.");
        setStatus('error');
      }
    } catch {
      setErrorMessage("Failed to connect to the server.");
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-28 relative section-glow">
      {/* Background orb */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl font-bold mb-6">Let&apos;s <span className="text-gradient">Innovate</span> Together</h2>
            <p className="text-foreground/60 font-medium text-[15px] mb-8 leading-relaxed">
              I&apos;m always looking for ambitious projects where I can contribute my expertise 
              in AI systems and distributed backends. Whether you&apos;re a recruiter or a 
              fellow engineer, I&apos;d love to hear from you.
            </p>

            <div className="space-y-4">
              <a 
                href={`mailto:${siteConfig.email}`} 
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-indigo-500/25 transition-all group hover:bg-white/[0.05]"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-lg">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-foreground/40 uppercase tracking-wider">Email Me</div>
                  <div className="text-sm font-bold text-foreground/80">{siteConfig.email}</div>
                </div>
              </a>

              <a 
                href={siteConfig.links.linkedin} 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-blue-500/25 transition-all group hover:bg-white/[0.05]"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-lg">
                  <Linkedin size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-foreground/40 uppercase tracking-wider">LinkedIn</div>
                  <div className="text-sm font-bold text-foreground/80">{siteConfig.name}</div>
                </div>
              </a>

              <a 
                href={siteConfig.links.github} 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/15 transition-all group hover:bg-white/[0.05]"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-lg">
                  <Github size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-foreground/40 uppercase tracking-wider">Github</div>
                  <div className="text-sm font-bold text-foreground/80">{siteConfig.links.github.split('/').pop()}</div>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 bg-white/[0.03] p-8 rounded-3xl border border-white/[0.06] backdrop-blur-2xl shadow-2xl relative overflow-hidden"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Name</label>
                  <input 
                    name="name"
                    type="text" 
                    required
                    className="w-full bg-white/[0.04] border border-white/[0.08] px-4 py-3 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/30 outline-none transition-all text-foreground/90 placeholder:text-foreground/25" 
                    placeholder="John Doe" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Email</label>
                  <input 
                    name="email"
                    type="email" 
                    required
                    className="w-full bg-white/[0.04] border border-white/[0.08] px-4 py-3 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/30 outline-none transition-all text-foreground/90 placeholder:text-foreground/25" 
                    placeholder="john@example.com" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Message</label>
                <textarea 
                  name="message"
                  required
                  rows={4} 
                  className="w-full bg-white/[0.04] border border-white/[0.08] px-4 py-3 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/30 outline-none transition-all resize-none text-foreground/90 placeholder:text-foreground/25" 
                  placeholder="Hey, let's talk about..." 
                />
              </div>
              
              <button 
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/25"
              >
                {status === 'sending' ? (
                  <>Sending...</>
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-emerald-400 font-bold justify-center mt-4"
                  >
                    <CheckCircle2 size={18} /> Message sent successfully!
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-rose-400 font-bold justify-center mt-4 text-center"
                  >
                    <AlertCircle size={18} /> {errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
