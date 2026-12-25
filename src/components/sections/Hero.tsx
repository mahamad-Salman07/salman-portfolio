
"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { ArrowDown, Download, ExternalLink } from "lucide-react";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene"),
  { ssr: false }
);

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center
      overflow-hidden bg-[#080d19] px-6 pb-16 pt-28 md:px-16"
    >
      <div className="pointer-events-none absolute left-1/4 top-1/4
        h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-7xl
        items-center gap-6 md:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <div className="mb-7 inline-flex items-center gap-3
            rounded-full border border-blue-500/30
            bg-blue-500/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse
              rounded-full bg-green-400" />
            <span className="text-sm text-blue-300">
              AI & Full Stack Developer
            </span>
          </div>

          <p className="text-lg text-slate-400">
            Hello, I'm
          </p>

          <h1 className="mt-3 text-6xl font-black
            leading-tight tracking-tight md:text-8xl">
            Salman
            <br />
            <span className="gradient-text">Shaik.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base
            leading-8 text-slate-400 md:text-lg">
            I build modern applications, explore artificial
            intelligence and transform ideas into practical
            digital experiences.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects"
              className="blue-glow flex items-center gap-2
              rounded-xl bg-blue-600 px-6 py-3 font-semibold
              transition hover:bg-blue-500">
              Explore Projects
              <ExternalLink size={17} />
            </a>

            <a href="/resume.pdf" download
              className="glass flex items-center gap-2
              rounded-xl px-6 py-3 transition hover:border-blue-400">
              <Download size={18} />
              Download CV
            </a>
          </div>

          <div className="mt-9 flex gap-3">
            {["Python", "Java", "React", "SQL"].map((skill) => (
              <span key={skill}
                className="rounded-lg border border-white/10
                bg-white/[0.04] px-3 py-2 text-xs text-slate-300">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative"
        >
          <HeroScene />
        </motion.div>
      </div>

      <a href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2
        -translate-x-1/2 text-slate-500 hover:text-blue-400">
        <ArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}
