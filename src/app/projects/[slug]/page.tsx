import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import { ExternalLink, ArrowLeft, Terminal, Cpu, Lightbulb, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { GithubIcon } from "@/components/Icons";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const project = projects.find(p => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#030014] text-slate-50 flex flex-col selection:bg-blue-500/30">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-24 relative z-10">
        {/* Background glow effects */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-blue-600/10 rounded-full filter blur-[120px]"></div>
        </div>

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          
          {/* Back button */}
          <Link 
            href="/#projects" 
            className="inline-flex items-center gap-2 px-4 py-2 text-sm text-slate-400 hover:text-white bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-xl transition-all mb-10 w-fit"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Projects
          </Link>
          
          {/* Header Info */}
          <div className="mb-12">
            <span className="px-3 py-1 text-xs font-bold tracking-wider text-blue-400 bg-blue-950/60 border border-blue-500/20 rounded-md uppercase">
              {project.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mt-4 mb-6 leading-tight">
              {project.title}
            </h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-4xl">
              {project.description}
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-14">
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all font-bold text-sm border border-white/10 hover:border-blue-500/30"
            >
              <GithubIcon className="w-5 h-5 text-slate-300" /> View Code on GitHub
            </a>
            {project.liveUrl !== project.githubUrl && project.liveUrl !== "#" && (
              <a 
                href={project.liveUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] rounded-xl transition-all font-bold text-sm"
              >
                <ExternalLink className="w-5 h-5" /> Live Application Demo
              </a>
            )}
          </div>

          {/* High-Fidelity Project Visual (Screenshot Container) */}
          <div className="w-full aspect-video md:h-[450px] bg-slate-950 rounded-2xl mb-16 relative overflow-hidden border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/60 to-transparent z-10"></div>
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover opacity-90"
            />
          </div>

          {/* Layout Content */}
          <div className="grid md:grid-cols-12 gap-12 items-start">
            
            {/* Left Content Column */}
            <div className="md:col-span-8 space-y-12">
              
              {/* Problem Statement */}
              <section className="glass-card p-8 rounded-2xl border border-white/5">
                <h2 className="text-xl md:text-2xl font-bold mb-4 text-white flex items-center gap-3">
                  <Terminal className="w-5 h-5 text-blue-400" />
                  Overview & Problem Statement
                </h2>
                <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                  {project.problemStatement || "Detailed overview and structural requirements are under engineering compilation."}
                </p>
              </section>

              {/* Key Features */}
              <section className="glass-card p-8 rounded-2xl border border-white/5">
                <h2 className="text-xl md:text-2xl font-bold mb-6 text-white flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  Core Functionality & Features
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      <p className="text-slate-300 text-sm leading-snug">{feature}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Challenges */}
              {project.challenges && (
                <section className="glass-card p-8 rounded-2xl border border-white/5">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 text-white flex items-center gap-3">
                    <Cpu className="w-5 h-5 text-rose-400" />
                    Challenges Faced
                  </h2>
                  <ul className="space-y-4">
                    {project.challenges.map((challenge, idx) => (
                      <li key={idx} className="flex gap-3.5 items-start">
                        <span className="text-xs font-bold text-rose-400 font-mono mt-0.5">0{idx+1}.</span>
                        <p className="text-slate-400 text-sm md:text-base leading-relaxed">{challenge}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Learnings */}
              {project.learnings && (
                <section className="glass-card p-8 rounded-2xl border border-white/5">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 text-white flex items-center gap-3">
                    <Lightbulb className="w-5 h-5 text-amber-400" />
                    Key Learnings
                  </h2>
                  <ul className="space-y-4">
                    {project.learnings.map((learning, idx) => (
                      <li key={idx} className="flex gap-3.5 items-start">
                        <span className="text-xs font-bold text-amber-400 font-mono mt-0.5">✓</span>
                        <p className="text-slate-400 text-sm md:text-base leading-relaxed">{learning}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Right Tech Specs Column */}
            <div className="md:col-span-4 space-y-6 md:sticky md:top-32">
              <div className="glass-card p-6 rounded-2xl border border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/5 pb-4 mb-4">
                  Tech Specifications
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map(tech => (
                    <span 
                      key={tech} 
                      className="px-3 py-1.5 bg-blue-500/5 border border-blue-500/20 rounded-lg text-xs font-medium text-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
