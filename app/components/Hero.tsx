"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personalInfo } from "../data";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

const profileImage = "/profile.jpg";
const GRAD = "linear-gradient(110deg, #60a5fa 0%, #818cf8 100%)";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-blue-600/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div className="space-y-8">
            <motion.div {...fadeUp(0)} className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
                Hi, I&apos;m<br />
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: GRAD }}>
                  {personalInfo.name}
                </span>
              </h1>
              <p className="text-transparent bg-clip-text text-3xl md:text-4xl font-semibold" style={{ backgroundImage: GRAD }}>
                {personalInfo.title}
              </p>
            </motion.div>

            <motion.p {...fadeUp(0.1)} className="text-lg text-slate-400 leading-relaxed max-w-lg">
              {personalInfo.bio}
            </motion.p>

            <motion.div {...fadeUp(0.2)} className="flex gap-4 flex-wrap">
              <a href="#contact" className="btn-glow inline-block">Contact</a>
              <a href="#projects" className="btn-ghost inline-block">View Work</a>
            </motion.div>

            <motion.div {...fadeUp(0.3)} className="flex gap-4">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
                className="glass w-10 h-10 flex items-center justify-center text-slate-400 hover:text-blue-400 transition-colors" aria-label="GitHub">
                <FiGithub size={18} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
                className="glass w-10 h-10 flex items-center justify-center text-slate-400 hover:text-blue-400 transition-colors" aria-label="LinkedIn">
                <FiLinkedin size={18} />
              </a>
              <a href={`mailto:${personalInfo.email}`}
                className="glass w-10 h-10 flex items-center justify-center text-slate-400 hover:text-blue-400 transition-colors" aria-label="Email">
                <FiMail size={18} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right — profile photo */}
          <motion.div {...fadeUp(0.3)} className="relative flex justify-center items-center">
            <div className="relative flex justify-center items-center">
              {/* Glow ring */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/25 via-indigo-500/20 to-transparent rounded-full blur-3xl scale-110" />
              {/* Border ring */}
              <div className="absolute inset-0 rounded-2xl border border-blue-400/20 scale-[1.03]" />
              <img
                src={profileImage}
                alt={personalInfo.name}
                className="relative z-10 w-full max-w-sm h-auto rounded-2xl object-cover shadow-2xl shadow-blue-900/40"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
