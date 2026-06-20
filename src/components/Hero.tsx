"use client";

import { motion } from "framer-motion";
import { Terminal, BrainCircuit, Code2, Database, Sparkles, ArrowRight, Download, Send } from "lucide-react";

const technologies = [
  { name: "Python", color: "text-blue-400 border-blue-500/20 bg-blue-500/5" },
  { name: "Machine Learning", color: "text-violet-400 border-violet-500/20 bg-violet-500/5" },
  { name: "Computer Vision", color: "text-cyan-400 border-cyan-500/20 bg-cyan-500/5" },
  { name: "NLP", color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5" },
  { name: "Flask", color: "text-amber-400 border-amber-500/20 bg-amber-500/5" },
  { name: "TensorFlow", color: "text-orange-400 border-orange-500/20 bg-orange-500/5" },
  { name: "YOLO", color: "text-rose-400 border-rose-500/20 bg-rose-500/5" },
  { name: "OpenCV", color: "text-teal-400 border-teal-500/20 bg-teal-500/5" }
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Visual background glows */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-[120px] animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-violet-600 rounded-full mix-blend-screen filter blur-[120px] animate-pulse" style={{ animationDelay: "2.5s" }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-cyan-600 rounded-full mix-blend-screen filter blur-[120px] animate-pulse" style={{ animationDelay: "5s" }}></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full text-center">
        <div className="flex flex-col items-center space-y-8">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-white/5 text-xs md:text-sm font-semibold text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.1)]"
          >
            <BrainCircuit className="w-4 h-4 text-blue-400 animate-pulse" />
            <span>AI & ML ENGINEER IN THE MAKING</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1] max-w-4xl"
          >
            Building Intelligent Systems <br className="hidden md:block" />
            with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 drop-shadow-[0_0_30px_rgba(99,102,241,0.2)]">AI & Python</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-slate-400 max-w-3xl leading-relaxed"
          >
            MCA Student focused on Artificial Intelligence, Machine Learning, Computer Vision, Natural Language Processing, and Python Development.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto"
          >
            <a 
              href="#projects" 
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 border border-blue-500/30"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="/resume/Uday_Suryavanshi_Resume.pdf" 
              download="Uday_Suryavanshi_Resume.pdf"
              className="px-8 py-4 rounded-full glass text-slate-200 hover:text-white font-bold hover:bg-white/10 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 border border-white/10 hover:border-blue-500/30"
            >
              <Download className="w-4 h-4 text-blue-400" />
              Download Resume
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 rounded-full glass text-slate-200 hover:text-white font-bold hover:bg-white/10 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 border border-white/10 hover:border-violet-500/30"
            >
              <Send className="w-4 h-4 text-violet-400" />
              Contact Me
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="pt-16 w-full max-w-4xl"
          >
            <p className="text-xs font-semibold text-slate-500 mb-6 uppercase tracking-[0.2em] flex items-center justify-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              Primary Core Stack
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {technologies.map((tech, i) => (
                <div 
                  key={tech.name} 
                  className={`px-4 py-2.5 rounded-xl border ${tech.color} text-xs md:text-sm font-semibold flex items-center gap-2 hover:scale-105 transition-transform cursor-default`}
                >
                  {i % 4 === 0 && <Terminal className="w-4 h-4" />}
                  {i % 4 === 1 && <BrainCircuit className="w-4 h-4" />}
                  {i % 4 === 2 && <Code2 className="w-4 h-4" />}
                  {i % 4 === 3 && <Database className="w-4 h-4" />}
                  {tech.name}
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
