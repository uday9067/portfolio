"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, BrainCircuit, Download } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-[#030014]/75 backdrop-blur-md border-b border-white/5 py-4" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-bold text-xl md:text-2xl tracking-tighter flex items-center gap-2 group">
            <div className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/30 group-hover:border-blue-500/60 transition-colors">
              <BrainCircuit className="w-5 h-5 text-blue-400 group-hover:rotate-6 transition-transform" />
            </div>
            <span className="text-white">Uday</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 font-extrabold font-mono">.AI</span>
          </Link>
          
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
            <Link href="/#about" className="hover:text-white hover:underline decoration-blue-500 underline-offset-4 transition-colors">About</Link>
            <Link href="/#skills" className="hover:text-white hover:underline decoration-blue-500 underline-offset-4 transition-colors">Skills</Link>
            <Link href="/#projects" className="hover:text-white hover:underline decoration-blue-500 underline-offset-4 transition-colors">Projects</Link>
            <Link href="/#contact" className="hover:text-white hover:underline decoration-blue-500 underline-offset-4 transition-colors">Contact</Link>
          </div>

          <div className="hidden md:block">
            <a 
              href="/resume/Uday_Suryavanshi_Resume.pdf" 
              download="Uday_Suryavanshi_Resume.pdf"
              className="px-5 py-2.5 rounded-xl bg-blue-500/5 hover:bg-blue-600/10 border border-blue-500/25 hover:border-blue-500/50 text-blue-400 hover:text-blue-300 transition-all font-bold text-xs flex items-center gap-2"
            >
              <Download className="w-3.5 h-3.5" />
              Download Resume
            </a>
          </div>

          <button className="md:hidden text-slate-300 hover:text-white p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass absolute top-full left-0 w-full flex flex-col p-6 space-y-4 shadow-2xl border-b border-white/5 overflow-hidden"
          >
            <Link href="/#about" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-300 hover:text-white py-1">About</Link>
            <Link href="/#skills" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-300 hover:text-white py-1">Skills</Link>
            <Link href="/#projects" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-300 hover:text-white py-1">Projects</Link>
            <Link href="/#contact" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-300 hover:text-white py-1">Contact</Link>
            <a 
              href="/resume/Uday_Suryavanshi_Resume.pdf" 
              download="Uday_Suryavanshi_Resume.pdf"
              onClick={() => setIsOpen(false)}
              className="text-blue-400 font-bold text-lg pt-4 border-t border-white/5 flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
