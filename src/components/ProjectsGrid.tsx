"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, Project } from "@/data/projects";
import { ExternalLink, ArrowRight, Layers } from "lucide-react";
import Link from "next/link";
import { GithubIcon } from "@/components/Icons";

export default function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Computer Vision", "NLP & AI", "ML & Full Stack"];

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Computer Vision") {
      return project.category.includes("Computer Vision");
    }
    if (activeFilter === "NLP & AI") {
      return project.category.includes("NLP") || project.category.includes("Education");
    }
    if (activeFilter === "ML & Full Stack") {
      return project.category.includes("Machine Learning") || project.category.includes("Full Stack");
    }
    return true;
  });

  return (
    <section id="projects" className="py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-xs font-semibold text-blue-400 tracking-[0.25em] uppercase mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Work
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-white">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400">Projects</span>
            </h3>
            <p className="text-slate-400 mt-4 max-w-xl text-base md:text-lg">
              Demonstrating practical capabilities across Computer Vision, Natural Language Processing, and Predictive Modeling.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2 bg-white/[0.02] border border-white/5 p-1.5 rounded-2xl backdrop-blur-md">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group glass-card rounded-2xl overflow-hidden border border-white/5 hover:border-blue-500/30 flex flex-col h-full hover:-translate-y-1.5 transition-all duration-350"
              >
                {/* Project Image */}
                <div className="h-52 w-full relative overflow-hidden bg-slate-950 border-b border-white/5 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent z-10 opacity-70"></div>
                  {/* Zooming background image */}
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-110 transition-transform duration-700" 
                  />
                  {/* Category Pill Overlaid */}
                  <span className="absolute top-4 left-4 z-20 px-2.5 py-1 text-[10px] font-bold tracking-wider text-blue-400 bg-blue-950/70 border border-blue-500/20 rounded-md backdrop-blur-md uppercase">
                    {project.category}
                  </span>
                </div>

                {/* Content Box */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-3 gap-2">
                    <h4 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h4>
                    
                    {/* Action Links */}
                    <div className="flex gap-2 shrink-0">
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        title="View Codebase"
                        className="p-2 bg-white/5 hover:bg-blue-600/10 border border-white/10 hover:border-blue-500/40 rounded-xl transition-all text-slate-400 hover:text-blue-400"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                      {/* Only display live demo button if liveUrl is different from githubUrl or customized */}
                      {project.liveUrl !== project.githubUrl && project.liveUrl !== "#" && (
                        <a 
                          href={project.liveUrl} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          title="View Live Application"
                          className="p-2 bg-white/5 hover:bg-violet-600/10 border border-white/10 hover:border-violet-500/40 rounded-xl transition-all text-slate-400 hover:text-violet-400"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm mb-6 leading-relaxed flex-grow line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech stack chips (shows first 3, then "+N" count) */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span key={tech} className="text-[10px] font-bold text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="text-[10px] font-semibold text-slate-500 bg-white/[0.02] px-2 py-1 rounded">
                        +{project.techStack.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* case study link */}
                  <Link 
                    href={`/projects/${project.slug}`} 
                    className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 group-hover:text-blue-300 tracking-wider uppercase transition-colors mt-auto w-fit"
                  >
                    View Case Study 
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
