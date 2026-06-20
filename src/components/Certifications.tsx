"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, BookmarkCheck } from "lucide-react";

const certs = [
  { name: "Introduction to Machine Learning", issuer: "NPTEL (IIT Kharagpur)", date: "Verified" },
  { name: "Elements of AI (Python Edition)", issuer: "University of Helsinki & MinnaLearn", date: "Verified" },
  { name: "Python for Machine Learning", issuer: "Cognitive Class | IBM Developer Skills Network", date: "Verified" },
  { name: "C Programming Certification", issuer: "Spoken Tutorial Project, IIT Bombay", date: "Verified" },
  { name: "C++ Programming Certification", issuer: "Spoken Tutorial Project, IIT Bombay", date: "Verified" },
];

export default function Certifications() {
  return (
    <section className="py-32 relative z-10 bg-[#030014]/40 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative">
        
        <div className="text-center mb-20">
          <h2 className="text-xs font-semibold text-emerald-400 tracking-[0.25em] uppercase mb-4 flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            Credentials
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white">
            Licenses & <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Certifications</span>
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-card p-6 rounded-2xl flex items-center gap-4 border border-white/5 hover:border-emerald-500/30 transition-all glow-emerald group cursor-default"
            >
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 group-hover:border-emerald-500/40 rounded-xl transition-colors">
                <Award className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-white text-sm md:text-base leading-snug group-hover:text-emerald-300 transition-colors">
                  {cert.name}
                </h4>
                <div className="flex items-center gap-1.5">
                  <BookmarkCheck className="w-3.5 h-3.5 text-slate-500" />
                  <p className="text-xs font-medium text-slate-400">{cert.issuer}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
