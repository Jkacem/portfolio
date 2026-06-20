"use client";

import { motion } from "framer-motion";
import { experience } from "../data";

const GRAD = "linear-gradient(110deg, #60a5fa 0%, #818cf8 100%)";

export default function Experience() {
  return (
    <section id="experience" className="py-28 max-w-6xl mx-auto px-6">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-14">
        <h2 className="text-3xl md:text-4xl font-semibold text-transparent bg-clip-text" style={{ backgroundImage: GRAD }}>
          Experience
        </h2>
        <hr className="glow-line mt-4 max-w-xs" />
      </motion.div>

      <div className="flex flex-col gap-6">
        {experience.map((exp, i) => (
          <motion.div key={exp.title}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass p-7 group">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <h3 className="text-white font-bold text-lg group-hover:text-blue-300 transition-colors">{exp.title}</h3>
                <p className="text-blue-400 text-sm mt-0.5">{exp.company}</p>
              </div>
              <span className="glass px-3 py-1 text-xs font-mono text-slate-400 shrink-0">{exp.period}</span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-5">{exp.description}</p>

            <ul className="flex flex-col gap-2.5 mb-6">
              {exp.highlights.map((h, j) => (
                <li key={j} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <span className="text-blue-400 shrink-0 mt-0.5">▹</span>
                  {h}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {exp.tech.map((t) => (
                <span key={t} className="pill">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
