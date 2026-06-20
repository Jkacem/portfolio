import type { Metadata } from "next";
import { Inter, Josefin_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const josefin = Josefin_Sans({ subsets: ["latin"], variable: "--font-josefin", weight: ["300", "400", "600", "700"] });

export const metadata: Metadata = {
  title: "Kacem Jemni — AI & Software Developer",
  description:
    "Portfolio of Kacem Jemni — AI, IoT, computer vision and full-stack developer based in Tunis, Tunisia.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${josefin.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
