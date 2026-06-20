"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Code2, FolderGit2, BookOpen, BrainCircuit } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Projects Completed", value: "15+", icon: <FolderGit2 className="w-5 h-5 text-blue-400" /> },
    { label: "AI/ML Projects", value: "6", icon: <Code2 className="w-5 h-5 text-violet-400" /> },
    { label: "Certifications", value: "5", icon: <Award className="w-5 h-5 text-emerald-400" /> },
    { label: "Competition Wins", value: "4", icon: <GraduationCap className="w-5 h-5 text-amber-400" /> },
  ];

  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Sinhgad Institute of Management, Pune",
      period: "2024 - Present",
      description: "Focused on advanced algorithms, Machine Learning systems, computer networks, and full stack software architecture.",
      badge: "Current"
    },
    {
      degree: "Bachelor of Science in Computer Science (BSc CS)",
      institution: "Vidya Pratishthan Arts Science and commerce college baramati",
      period: "2021 - 2024",
      description: "Graduated with a CGPA of 8.44/10. Built foundational skills in computer science, software engineering, databases, and programming paradigms.",
      badge: "Completed"
    }
  ];

  return (
    <section id="about" className="py-32 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-20">
          <h2 className="text-xs font-semibold text-blue-400 tracking-[0.25em] uppercase mb-4 flex items-center justify-center gap-2">
            <BrainCircuit className="w-4 h-4" />
            Background
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400">Story & Journey</span>
          </h3>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Story Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-6 text-slate-400 leading-relaxed text-base md:text-lg">
              <p>
                I am a dedicated <strong className="text-white font-semibold">Master of Computer Applications (MCA)</strong> student at Sinhgad Institute of Management, holding a strong foundation with a <strong className="text-white font-semibold">BSc in Computer Science (CGPA: 8.44/10)</strong>. 
              </p>
              <p>
                My drive is centered on solving real-world, operational challenges by leveraging modern <strong className="text-white font-semibold">Artificial Intelligence and Machine Learning</strong> frameworks. Rather than just studying theoretical algorithms, I actively build and deploy working projects that deliver automated value.
              </p>
              <p>
                Whether it is engineering hand gesture recognition systems with <strong className="text-white font-semibold">Computer Vision</strong>, developing NLP-enabled chatbots for academic institutions, or writing clean data classifiers, I continuously refine my skills to build high-performance software.
              </p>
            </div>

            {/* Interactive Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {stats.map((stat, i) => (
                <motion.div 
                  key={stat.label}
                  whileHover={{ y: -5 }}
                  className="glass-card p-6 rounded-2xl flex items-center gap-4 border border-white/5"
                >
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                    {stat.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">{stat.value}</h4>
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education Timeline Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 space-y-8"
          >
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              Education
            </h4>

            <div className="space-y-6 relative border-l border-white/5 pl-6 ml-2">
              {education.map((item, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline dot */}
                  <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-500 ring-4 ring-[#030014] group-hover:scale-125 transition-transform" />
                  
                  <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-indigo-500/20">
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <span className="text-xs font-semibold text-slate-400 font-mono">{item.period}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${idx === 0 ? "bg-blue-500/10 text-blue-400" : "bg-emerald-500/10 text-emerald-400"}`}>
                        {item.badge}
                      </span>
                    </div>
                    <h5 className="font-bold text-white leading-snug mb-1 group-hover:text-blue-400 transition-colors">
                      {item.degree}
                    </h5>
                    <p className="text-xs text-indigo-300 font-medium mb-3">{item.institution}</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
