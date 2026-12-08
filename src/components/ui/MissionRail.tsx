"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

// 경유지는 항로 위에 균등하게 배치한다
const WAYPOINTS = [
  { id: "top", label: "Launch", className: "top-0" },
  { id: "about", label: "Origin", className: "top-1/3" },
  { id: "experience", label: "Missions", className: "top-2/3" },
  { id: "contact", label: "Contact", className: "top-full" },
];

// 스크롤 위치를 경유지 사이 구간으로 환산해 항로 위 비율(0 ~ 1)로 바꾼다
const toRailProgress = (scrollY: number, offsets: number[]): number => {
  if (offsets.length < 2) return 0;
  const segment = 1 / (offsets.length - 1);
  for (let i = 0; i < offsets.length - 1; i++) {
    const start = offsets[i];
    const end = offsets[i + 1];
    if (scrollY < end) {
      const local = end > start ? (scrollY - start) / (end - start) : 1;
      return (i + Math.max(0, Math.min(local, 1))) * segment;
    }
  }
  return 1;
};

// 화면 오른쪽의 항로 표시: 지금 페이지의 어디쯤을 탐사 중인지 보여준다
export default function MissionRail() {
  const { scrollY } = useScroll();
  // 각 섹션이 화면 위에 닿는 스크롤 위치
  const offsetsRef = useRef<number[]>([]);

  // 섹션 위치를 재서 저장한다 (레이아웃이 바뀌면 다시 계산)
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      offsetsRef.current = WAYPOINTS.map((point, i) => {
        const el = document.getElementById(point.id);
        // 마지막 경유지는 페이지 끝에 도달했을 때로 본다
        if (!el || i === WAYPOINTS.length - 1) return maxScroll;
        return Math.min(el.getBoundingClientRect().top + window.scrollY, maxScroll);
      });
    });
    observer.observe(document.body);
    return () => observer.disconnect();
  }, []);

  const probeTop = useTransform(scrollY, (y) =>
    `${toRailProgress(y, offsetsRef.current) * 100}%`,
  );

  return (
    <div className="pointer-events-none fixed top-1/2 right-8 z-40 hidden h-[44vh] -translate-y-1/2 xl:block">
      {/* 항로 선 */}
      <div className="absolute inset-y-0 right-0 w-px bg-white/10" />
      <motion.div
        style={{ height: probeTop }}
        className="absolute top-0 right-0 w-px bg-gradient-to-b from-white/0 to-white/70"
      />

      {/* 경유지 */}
      {WAYPOINTS.map((point) => (
        <a
          key={point.id}
          href={`#${point.id}`}
          className={`pointer-events-auto absolute right-0 flex -translate-y-1/2 translate-x-[3.5px] items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase transition-colors hover:text-white ${point.className}`}
        >
          {point.label}
          <span className="h-[7px] w-[7px] rounded-full border border-white/40 bg-space" />
        </a>
      ))}

      {/* 탐사선 */}
      <motion.div
        style={{ top: probeTop }}
        className="absolute right-0 translate-x-1/2 -translate-y-1/2"
      >
        <span className="block h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_3px_rgba(255,255,255,0.6)]" />
      </motion.div>
    </div>
  );
}
