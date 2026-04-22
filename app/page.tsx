import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-indigo-500/30">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Research />
      <Experience />
      <Skills />
      <Contact />
      <footer className="py-12 border-t border-white/[0.06] relative">
        <div className="container max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm font-bold tracking-tight">
            {siteConfig.name}<span className="text-indigo-400">.</span> Portfolio 2026
          </div>
          <div className="text-sm text-foreground/40 font-medium">
            Built with Next.js, Framer Motion & Tailwind CSS
          </div>
          <div className="flex items-center gap-6 text-sm font-bold">
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="text-foreground/50 hover:text-indigo-400 transition-colors">GitHub</a>
            <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-foreground/50 hover:text-indigo-400 transition-colors">LinkedIn</a>
            <a href={siteConfig.resume} target="_blank" rel="noopener noreferrer" className="text-foreground/50 hover:text-indigo-400 transition-colors">Resume</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
