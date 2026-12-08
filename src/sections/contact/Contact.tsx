"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const LINKS = [
  { label: "GitHub", handle: "@KingGyeongHoo", url: "https://github.com/KingGyeongHoo" },
  { label: "Blog", handle: "kinggh.tistory.com", url: "https://kinggh.tistory.com/" },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const Contact = () => {
  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-space starfield px-6 md:px-16 pt-40 md:pt-56 pb-10"
    >
      {/* 하단 지평선 빛 */}
      <div className="pointer-events-none absolute -bottom-[40vw] left-1/2 h-[60vw] w-[120vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,240,220,0.14)_0%,rgba(140,160,255,0.06)_40%,transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        >
          <p className="mb-8 font-mono text-xs tracking-[0.25em] text-white/40 uppercase">
            (03) Contact
          </p>
          <h2 className="font-display text-[14vw] md:text-[10vw] font-extrabold leading-[0.9] tracking-[-0.04em]">
            Make{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em] text-white/55">
              contact.
            </span>
          </h2>
          <p className="mt-8 max-w-xl text-base md:text-lg text-white/50 break-keep">
            새로운 프로젝트나 협업에 대해 이야기하고 싶으신가요? 언제든 편하게
            연락 주세요.
          </p>
        </motion.div>

        {/* 링크 목록 */}
        <ul className="mt-20 border-b border-white/10">
          {LINKS.map((link, i) => (
            <motion.li
              key={link.url}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE_OUT }}
              className="border-t border-white/10"
            >
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 py-7 md:py-9"
              >
                <span className="font-display text-3xl md:text-6xl font-bold tracking-[-0.03em] text-white/85 transition-all duration-500 group-hover:translate-x-3 group-hover:text-white">
                  {link.label}
                </span>
                <span className="flex items-center gap-4">
                  <span className="hidden md:inline font-mono text-sm text-white/40">
                    {link.handle}
                  </span>
                  <span className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight size={22} />
                  </span>
                </span>
              </a>
            </motion.li>
          ))}
        </ul>

        {/* 푸터 */}
        <footer className="mt-40 flex flex-col gap-6">
          <p className="font-display text-[min(9vw,7.5rem)] font-extrabold leading-[0.85] pb-[0.18em] tracking-[-0.04em] bg-gradient-to-b from-white/25 to-white/0 bg-clip-text text-transparent select-none">
            Gyeonghoo
          </p>
          <div className="flex justify-between font-mono text-[11px] tracking-[0.2em] text-white/35 uppercase">
            <span>© 2026 Gyeonghoo Song</span>
            <a href="#top" className="transition-colors hover:text-white">
              Return to launch ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};
