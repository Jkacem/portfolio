"use client";

import { motion } from "framer-motion";
import { personalInfo, skills } from "../data";

const GRAD = "linear-gradient(110deg, #60a5fa 0%, #818cf8 100%)";

export default function About() {
  return (
    <section id="about" className="py-28 max-w-6xl mx-auto px-6">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-semibold text-transparent bg-clip-text mb-4" style={{ backgroundImage: GRAD }}>
          About
        </h2>
        <hr className="glow-line mt-4 max-w-xs mx-auto" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
        className="text-center text-lg text-slate-400 leading-relaxed max-w-3xl mx-auto mb-20"
      >
        {personalInfo.aboutText}
      </motion.p>

      <div>
        <motion.h3
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
          className="text-2xl font-semibold text-white text-center mb-12"
        >
          Skills &amp; Expertise
        </motion.h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 + index * 0.05 }}
              className="glass p-6"
            >
              <h4 className="text-sm font-semibold text-transparent bg-clip-text mb-4" style={{ backgroundImage: GRAD }}>
                {skillGroup.category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item) => (
                  <span key={item} className="pill">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
