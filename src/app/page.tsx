import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import ProjectsGrid from "@/components/ProjectsGrid";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import NeuralBackground from "@/components/NeuralBackground";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030014] text-slate-50 selection:bg-blue-500/30 relative">
      {/* Interactive Neural Network Particles Canvas Background */}
      <NeuralBackground />
      
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <ProjectsGrid />
      <Certifications />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  );
}
