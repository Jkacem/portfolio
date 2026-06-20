"use client";

import { motion } from "framer-motion";
import { skills } from "../data";

const GRAD = "linear-gradient(110deg, #60a5fa 0%, #818cf8 100%)";

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-indigo-600/6 rounded-full blur-[100px]" />
      </div>
      <div className="max-w-6xl mx-auto px-6 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-transparent bg-clip-text" style={{ backgroundImage: GRAD }}>
            Tech Stack
          </h2>
          <hr className="glow-line mt-4 max-w-xs" />
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((group, i) => (
            <motion.div key={group.category}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
              className="glass p-5">
              <p className="text-blue-400 text-xs font-mono uppercase tracking-widest mb-4">{group.category}</p>
              <div className="flex flex-col gap-2">
                {group.items.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors group">
                    <span className="w-1 h-1 bg-blue-400/50 rounded-full group-hover:bg-blue-400 transition-colors shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
