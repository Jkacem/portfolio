"use client";

import { motion } from "framer-motion";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data";

const GRAD = "linear-gradient(110deg, #60a5fa 0%, #818cf8 100%)";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-600/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold text-transparent bg-clip-text mb-4" style={{ backgroundImage: GRAD }}>
            Recent Work
          </h2>
          <p className="text-slate-400 text-base">A selection of projects I&apos;ve worked on</p>
          <hr className="glow-line mt-4 max-w-xs mx-auto" />
        </motion.div>

        {/* Featured */}
        <div className="flex flex-col gap-6 mb-10">
          {featured.map((p, i) => (
            <motion.div key={p.title}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass p-7 group relative overflow-hidden">
              <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/3 transition-colors duration-500 rounded-[16px]" />
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/15 border border-blue-400/20 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-400/20">
                      Featured Project
                    </span>
                  </div>
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    className="glass w-9 h-9 flex items-center justify-center text-slate-400 hover:text-blue-400 transition-colors" aria-label="GitHub">
                    <FiArrowUpRight size={17} />
                  </a>
                </div>
                <h3 className="text-white font-bold text-xl mb-3 group-hover:text-blue-300 transition-colors">{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => <span key={t} className="pill">{t}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Others */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {others.map((p, i) => (
            <motion.div key={p.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass p-5 flex flex-col gap-3 group">
              <div className="flex items-start justify-between">
                <div className="w-9 h-9 bg-blue-500/15 border border-blue-400/20 rounded-xl flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                </div>
                <a href={p.github} target="_blank" rel="noopener noreferrer"
                  className="text-slate-600 hover:text-blue-400 transition-colors" aria-label="GitHub">
                  <FiGithub size={17} />
                </a>
              </div>
              <h3 className="text-white font-semibold group-hover:text-blue-300 transition-colors">{p.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed flex-1">{p.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                {p.tech.slice(0, 3).map((t) => <span key={t} className="pill text-[10px]">{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-center">
          <a href="https://github.com/Jkacem" target="_blank" rel="noopener noreferrer" className="btn-ghost inline-flex items-center gap-2">
            <FiGithub size={17} /> View more on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
