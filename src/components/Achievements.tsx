"use client";

import { motion } from "framer-motion";
import { Trophy, Star, Target, Calendar } from "lucide-react";

const achievements = [
  { 
    title: "Hackathon Winner", 
    description: "Secured 1st Place in the Hackathon Competition, proposing and building an AI-powered prototype.", 
    year: "2024",
    icon: <Trophy className="w-5 h-5 text-amber-400 animate-bounce" />,
    badge: "1st Place"
  },
  { 
    title: "1st Rank – C Programming", 
    description: "Ranked 1st in the Inter-College C Programming Competition, evaluating algorithmic accuracy and efficiency.", 
    year: "2023",
    icon: <Star className="w-5 h-5 text-amber-400" />,
    badge: "Gold Medal"
  },
  { 
    title: "3rd Rank – State C Programming", 
    description: "Placed 3rd in the State-Level C Programming Competition competing against participants from over 50 universities.", 
    year: "2023",
    icon: <Target className="w-5 h-5 text-indigo-400" />,
    badge: "State Level"
  },
  { 
    title: "2nd Prize – Volleyball Championship", 
    description: "Finished as Runners-Up in the Inter-College Volleyball Championship, demonstrating leadership and collaborative teamwork.", 
    year: "2022",
    icon: <Trophy className="w-5 h-5 text-slate-400" />,
    badge: "2nd Prize"
  },
];

export default function Achievements() {
  return (
    <section className="py-32 relative z-10 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative">
        
        <div className="text-center mb-24">
          <h2 className="text-xs font-semibold text-amber-400 tracking-[0.25em] uppercase mb-4 flex items-center justify-center gap-2">
            <Trophy className="w-4 h-4" />
            Milestones
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white">
            Honors & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Achievements</span>
          </h3>
        </div>

        {/* Timeline Path */}
        <div className="space-y-12 relative before:absolute before:inset-0 before:left-6 before:translate-x-px md:before:left-1/2 md:before:-translate-x-px before:h-full before:w-[1px] before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {achievements.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative flex flex-col md:flex-row items-start md:justify-between group"
            >
              {/* Timeline Center Dot / Icon */}
              <div className="absolute left-6 -translate-x-1/2 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-2xl border border-white/5 bg-[#030014] text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.05)] shrink-0 z-20 group-hover:border-amber-500/40 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.15)] transition-all">
                {item.icon}
              </div>
              
              {/* Timeline Card */}
              <div className="w-full pl-16 md:pl-0 md:w-[calc(50%-2.5rem)] md:group-odd:mr-auto md:group-even:ml-auto md:group-odd:text-right group-odd:pl-16 md:group-odd:pl-0 md:group-odd:pr-0">
                <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-amber-500/25 transition-all duration-300 glow-amber flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-4 md:group-odd:flex-row-reverse">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {item.badge}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 font-mono flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.year}
                    </span>
                  </div>
                  <h4 className="font-bold text-lg text-white group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
