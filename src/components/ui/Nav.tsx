"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

// 상단 중앙에 떠 있는 알약형 내비게이션
export default function Nav() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-3xl"
    >
      <div className="flex items-center justify-between gap-4 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl pl-5 pr-1.5 py-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.4)]">
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-tight"
        >
          GS<span className="text-white/40">.</span>
        </a>

        <ul className="hidden sm:flex items-center gap-7 text-sm text-white/60">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="transition-colors hover:text-white">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://github.com/KingGyeongHoo"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
        >
          GitHub
          <ArrowUpRight size={14} />
        </a>
      </div>
    </motion.nav>
  );
}
