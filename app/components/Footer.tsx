import { personalInfo } from "../data";

export default function Footer() {
  return (
    <footer className="py-8 text-center relative">
      <hr className="glow-line mb-8 max-w-6xl mx-auto" />
      <p className="text-slate-600 text-xs font-mono">
        Designed &amp; built by{" "}
        <span className="text-blue-400">{personalInfo.name}</span>
        {" · "}
        <span>{new Date().getFullYear()}</span>
        {" · "}
        Next.js &amp; Tailwind
      </p>
    </footer>
  );
}
