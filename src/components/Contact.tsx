"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    // Clear error on type
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    // Simulate database write / webhook submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-32 relative z-10 bg-[#030014]/40 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <h2 className="text-xs font-semibold text-blue-400 tracking-[0.25em] uppercase mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-pulse" />
                Connection
              </h2>
              <h3 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
                Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400">Collaborate</span>
              </h3>
              <p className="text-slate-400 mt-6 text-base md:text-lg leading-relaxed">
                I am actively seeking professional internships, junior engineer roles, and collaborative AI research opportunities. Drop me a line and let's build something intelligent.
              </p>
            </div>

            <div className="space-y-6 pt-4">
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-white/5 border border-white/10 group-hover:border-blue-500/30 rounded-2xl transition-all">
                  <Mail className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Email</span>
                  <a href="mailto:udaysuryavanshi2@gmail.com" className="text-base text-slate-300 hover:text-white transition-colors">
                    udaysuryavanshi2@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-white/5 border border-white/10 group-hover:border-blue-500/30 rounded-2xl transition-all">
                  <Phone className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Phone</span>
                  <a href="tel:+919067306576" className="text-base text-slate-300 hover:text-white transition-colors">
                    +91 9067306576
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-white/5 border border-white/10 group-hover:border-blue-500/30 rounded-2xl transition-all">
                  <MapPin className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Location</span>
                  <span className="text-base text-slate-300">
                    Baramati, Pune, Maharashtra, India
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a 
                href="https://github.com/uday9067" 
                target="_blank" 
                rel="noopener noreferrer" 
                title="GitHub Profile"
                className="p-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all hover:-translate-y-1"
              >
                <GithubIcon className="w-6 h-6" />
              </a>
              <a 
                href="https://www.linkedin.com/in/uday-suryavanshi-7971a8286" 
                target="_blank" 
                rel="noopener noreferrer" 
                title="LinkedIn Profile"
                className="p-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all hover:-translate-y-1"
              >
                <LinkedinIcon className="w-6 h-6" />
              </a>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 w-full"
          >
            <div className="glass-card p-8 rounded-2xl border border-white/5 w-full relative overflow-hidden">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center text-center py-16 space-y-4"
                  >
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                      <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Transmission Successful</h4>
                    <p className="text-slate-400 text-sm max-w-sm">
                      Thank you for reaching out. Your message has been received and compiled. I will get back to you shortly.
                    </p>
                    <button 
                      onClick={() => setStatus("idle")}
                      className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-300 rounded-xl transition-all mt-4 border border-white/10"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    onSubmit={handleSubmit} 
                    className="space-y-5"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Your Name</label>
                        <input 
                          type="text" 
                          id="name" 
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`w-full bg-slate-900/50 border ${errors.name ? "border-rose-500/50" : "border-white/10"} rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm`} 
                          placeholder="John Doe" 
                        />
                        {errors.name && <span className="text-[10px] text-rose-400 font-semibold flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.name}</span>}
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Address</label>
                        <input 
                          type="text" 
                          id="email" 
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full bg-slate-900/50 border ${errors.email ? "border-rose-500/50" : "border-white/10"} rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm`} 
                          placeholder="john@example.com" 
                        />
                        {errors.email && <span className="text-[10px] text-rose-400 font-semibold flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.email}</span>}
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Subject</label>
                      <input 
                        type="text" 
                        id="subject" 
                        value={formData.subject}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-900/50 border ${errors.subject ? "border-rose-500/50" : "border-white/10"} rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm`} 
                        placeholder="Inquiry about Junior AI Developer position" 
                      />
                      {errors.subject && <span className="text-[10px] text-rose-400 font-semibold flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.subject}</span>}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Message</label>
                      <textarea 
                        id="message" 
                        rows={4} 
                        value={formData.message}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-900/50 border ${errors.message ? "border-rose-500/50" : "border-white/10"} rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none text-sm`} 
                        placeholder="Hi Uday, I would love to talk about a potential role at..."
                      />
                      {errors.message && <span className="text-[10px] text-rose-400 font-semibold flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.message}</span>}
                    </div>

                    <button 
                      type="submit" 
                      disabled={status === "submitting"}
                      className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] disabled:opacity-50 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer border border-blue-500/20"
                    >
                      {status === "submitting" ? (
                        <>Transmitting Message...</>
                      ) : (
                        <>
                          Transmit Message <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
