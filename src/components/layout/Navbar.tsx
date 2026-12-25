
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 md:px-10">
      <nav className="glass mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-2xl px-5 py-4">

        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-black tracking-wider"
          onClick={() => setMenuOpen(false)}
        >
          SALMAN<span className="text-blue-500">.DEV</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-blue-400"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Desktop Social Links */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href="https://github.com/mahamad-Salman07"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/mahamad-salman-shaik-00b99341a/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
          >
            LinkedIn
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="glass mx-2 mt-2 rounded-xl p-5 shadow-xl md:hidden">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-medium text-slate-200 transition hover:bg-blue-500/10 hover:text-blue-400"
            >
              {item.name}
            </a>
          ))}

          <div className="mt-4 flex gap-5 border-t border-white/10 pt-4">
            <a
              href="https://github.com/mahamad-Salman07"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-300 hover:text-blue-400"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/mahamad-salman-shaik-00b99341a/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-300 hover:text-blue-400"
            >
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
