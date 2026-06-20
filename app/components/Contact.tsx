"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { personalInfo } from "../data";

const GRAD = "linear-gradient(110deg, #60a5fa 0%, #818cf8 100%)";

export default function Contact() {
  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-600/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className="text-4xl md:text-5xl font-semibold text-transparent bg-clip-text mb-4" style={{ backgroundImage: GRAD }}>
            Contact
          </h2>
          <p className="text-slate-400 text-base max-w-xl mx-auto mb-12 leading-relaxed">
            Drop me a message and let&apos;s connect. Whether you have an opportunity or just want to say hi — I&apos;d love to hear from you.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          className="glass p-8 md:p-10 text-left">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Info */}
            <div className="flex flex-col gap-6">
              {[
                { icon: <FiMail />, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: <FiPhone />, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
                { icon: <FiMapPin />, label: "Location", value: personalInfo.location },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-blue-500/15 border border-blue-400/20 rounded-xl flex items-center justify-center shrink-0 text-blue-400">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-mono uppercase tracking-wider mb-0.5">{item.label}</p>
                    {item.href
                      ? <a href={item.href} className="text-slate-200 text-sm hover:text-blue-400 transition-colors">{item.value}</a>
                      : <p className="text-slate-200 text-sm">{item.value}</p>}
                  </div>
                </div>
              ))}

              <div className="flex gap-3 mt-2">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
                  className="glass w-10 h-10 flex items-center justify-center text-slate-400 hover:text-blue-400 transition-colors" aria-label="GitHub">
                  <FiGithub size={18} />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
                  className="glass w-10 h-10 flex items-center justify-center text-slate-400 hover:text-blue-400 transition-colors" aria-label="LinkedIn">
                  <FiLinkedin size={18} />
                </a>
              </div>
            </div>

            {/* Form */}
            <form action={`mailto:${personalInfo.email}`} method="GET" className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-1.5">Name</label>
                <input type="text" name="subject" placeholder="Your name"
                  className="w-full bg-white/5 border border-white/10 focus:border-blue-400/50 outline-none rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm transition-colors" />
              </div>
              <div>
                <label className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-1.5">Message</label>
                <textarea name="body" rows={4} placeholder="What's on your mind?"
                  className="w-full bg-white/5 border border-white/10 focus:border-blue-400/50 outline-none rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm resize-none transition-colors" />
              </div>
              <button type="submit" className="btn-glow text-center mt-1">Send Message</button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
