import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-[#030014] text-center relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Uday Suryavanshi. All rights reserved.
        </p>
        <p className="text-slate-600 text-xs mt-2 md:mt-0">
          Built with Next.js, TypeScript, Tailwind & Framer Motion
        </p>
        <div className="flex gap-6 text-sm text-slate-500">
          <Link href="#about" className="hover:text-blue-400 transition-colors">About</Link>
          <Link href="#projects" className="hover:text-blue-400 transition-colors">Projects</Link>
          <Link href="#contact" className="hover:text-blue-400 transition-colors">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
