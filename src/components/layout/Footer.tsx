
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080d19] px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col
        items-center justify-between gap-5 md:flex-row">

        <a href="#home" className="text-xl font-bold">
          SALMAN<span className="text-blue-500">.DEV</span>
        </a>

        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Salman Shaik.
          All rights reserved.
        </p>

        <div className="flex gap-5 text-sm text-slate-400">
          <a href="mailto:salmanperspect@gmail.com"
            className="flex items-center gap-2 hover:text-blue-400">
            <Mail size={18} /> Email
          </a>

          <a href="https://github.com/mahamad-Salman07"
            target="_blank" rel="noreferrer"
            className="hover:text-blue-400">
            GitHub
          </a>

          <a href="https://www.linkedin.com/in/mahamad-salman-shaik-00b99341a/"
            target="_blank" rel="noreferrer"
            className="hover:text-blue-400">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
