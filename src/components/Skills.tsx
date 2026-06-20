"use client";

import { motion } from "framer-motion";
import { Terminal, BrainCircuit, MessageSquare, Globe, Database, Cpu } from "lucide-react";

const skillCategories = [
  {
    title: "Programming",
    icon: <Terminal className="w-5 h-5 text-blue-400" />,
    glowClass: "glow-blue",
    skills: ["Python", "Java", "C", "C++", "SQL", "JavaScript"]
  },
  {
    title: "AI & Machine Learning",
    icon: <BrainCircuit className="w-5 h-5 text-violet-400" />,
    glowClass: "glow-violet",
    skills: ["TensorFlow", "PyTorch", "Scikit-Learn", "YOLO", "OpenCV", "MediaPipe"]
  },
  {
    title: "NLP",
    icon: <MessageSquare className="w-5 h-5 text-emerald-400" />,
    glowClass: "glow-emerald",
    skills: ["spaCy", "NLTK"]
  },
  {
    title: "Web Development",
    icon: <Globe className="w-5 h-5 text-cyan-400" />,
    glowClass: "glow-blue",
    skills: ["Flask", "Node.js", "HTML", "CSS", "JavaScript"]
  },
  {
    title: "Databases",
    icon: <Database className="w-5 h-5 text-amber-400" />,
    glowClass: "glow-amber",
    skills: ["MySQL", "PostgreSQL", "SQLite"]
  },
  {
    title: "Tools & Workflow",
    icon: <Cpu className="w-5 h-5 text-rose-400" />,
    glowClass: "glow-violet",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Jupyter Notebook"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative z-10 bg-[#030014]/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative">
        
        <div className="text-center mb-20">
          <h2 className="text-xs font-semibold text-violet-400 tracking-[0.25em] uppercase mb-4 flex items-center justify-center gap-2">
            <BrainCircuit className="w-4 h-4 animate-pulse" />
            Capabilities
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400">Arsenal & Stack</span>
          </h3>
          <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-base md:text-lg leading-relaxed">
            A comprehensive overview of the programming languages, ML frameworks, databases, and development tooling I utilize to build systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`glass-card p-8 rounded-2xl border border-white/5 transition-all duration-300 flex flex-col ${category.glowClass}`}
            >
              <div className="flex items-center gap-3.5 mb-6">
                <div className="p-2.5 bg-white/5 rounded-xl border border-white/5">
                  {category.icon}
                </div>
                <h4 className="text-lg font-bold text-white tracking-tight">{category.title}</h4>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1.5 bg-white/[0.03] border border-white/[0.07] rounded-lg text-xs font-medium text-slate-300 hover:bg-blue-600/10 hover:text-blue-300 hover:border-blue-500/40 cursor-default transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
