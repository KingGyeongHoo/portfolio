"use client";

import { useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useInView,
  useScroll,
  useTransform,
} from "motion/react";
import BlurText from "@/components/ui/BlurText";
import Galaxy from "@/components/ui/Galaxy";

const HEADLINE = ["Gyeonghoo", "Song"];

interface Spectrum {
  id: string;
  label: string;
  hueShift: number;
  saturation: number;
  // 선택 버튼의 색 점
  swatch: string;
}

// 첫 화면 은하 색: 기본은 실제 우주처럼 은색
const SPECTRUMS: Spectrum[] = [
  { id: "silver", label: "Silver", hueShift: 215, saturation: 0.08, swatch: "bg-zinc-300" },
  { id: "nebula", label: "Nebula", hueShift: 250, saturation: 0.6, swatch: "bg-gradient-to-br from-violet-400 to-pink-400" },
  { id: "aurora", label: "Aurora", hueShift: 150, saturation: 0.55, swatch: "bg-gradient-to-br from-teal-300 to-sky-400" },
  { id: "solar", label: "Solar", hueShift: 25, saturation: 0.5, swatch: "bg-gradient-to-br from-amber-300 to-orange-400" },
];

// 스크롤 진행도에 따른 비행 단계
const getFlightStatus = (v: number): string => {
  if (v < 0.04) return "Standby";
  if (v < 0.3) return "Launch";
  if (v < 0.7) return "Cruising";
  return "Warp";
};

// 진행도를 적경(RA) 표기로 변환: 05h 35m에서 이동할수록 증가
const toRightAscension = (v: number): string => {
  const totalMinutes = 5 * 60 + 35 + Math.round(v * 140);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
};

// 진행도를 적위(DEC) 표기로 변환
const toDeclination = (v: number): string => {
  const deg = -5 + v * 23;
  const sign = deg < 0 ? "−" : "+";
  return `${sign}${Math.abs(deg).toFixed(1).padStart(4, "0")}°`;
};

interface TelemetryProps {
  label: string;
  value: MotionValue<string>;
  unit?: string;
}

// HUD 수치 한 칸
const Telemetry = ({ label, value, unit }: TelemetryProps) => (
  <div className="flex flex-col gap-1">
    <span className="text-white/35">{label}</span>
    <span className="text-white/85">
      <motion.span>{value}</motion.span>
      {unit && <span className="ml-1 text-white/40">{unit}</span>}
    </span>
  </div>
);

export const Intro = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [spectrum, setSpectrum] = useState<Spectrum>(SPECTRUMS[0]);

  // 화면 밖에서는 WebGL 별 배경을 내려 GPU 사용을 멈춘다
  const inView = useInView(containerRef, { margin: "200px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 워프: 스크롤할수록 별 속으로 전진
  const galaxyScale = useTransform(scrollYProgress, [0, 1], [1, 2.2]);
  const galaxyRotate = useTransform(scrollYProgress, [0, 1], [0, 12]);
  const headlineY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const headlineOpacity = useTransform(scrollYProgress, [0.45, 0.85], [1, 0]);
  const sceneOpacity = useTransform(scrollYProgress, [0.85, 1], [1, 0]);

  // 항법 수치
  const distance = useTransform(scrollYProgress, (v) => (v * 4.24).toFixed(2));
  const velocity = useTransform(scrollYProgress, (v) =>
    (Math.pow(v, 1.6) * 0.99).toFixed(2),
  );
  const status = useTransform(scrollYProgress, getFlightStatus);
  const ra = useTransform(scrollYProgress, toRightAscension);
  const dec = useTransform(scrollYProgress, toDeclination);

  return (
    <>
      <section
        id="top"
        ref={containerRef}
        className="relative h-[240vh] w-full bg-space"
      >
        <motion.div
          style={{ opacity: sceneOpacity }}
          className="sticky top-0 h-screen w-full overflow-hidden"
        >
          {/* 은하 배경: 스크롤하면 앞으로 전진 */}
          <motion.div
            style={{ scale: galaxyScale, rotate: galaxyRotate }}
            className="absolute inset-0"
          >
            {inView && (
              <Galaxy
                hueShift={spectrum.hueShift}
                saturation={spectrum.saturation}
                density={1.3}
                glowIntensity={0.4}
                twinkleIntensity={0.5}
                rotationSpeed={0.05}
                starSpeed={0.4}
                mouseRepulsion
              />
            )}
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#050507_100%)]" />

          {/* 관측 프레임: 네 모서리 */}
          <div className="pointer-events-none absolute inset-x-5 top-24 bottom-5 md:inset-x-10 md:bottom-10">
            <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-white/30" />
            <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-white/30" />
            <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/30" />
            <span className="absolute right-0 bottom-0 h-5 w-5 border-r border-b border-white/30" />

            {/* 상단 HUD */}
            <div className="absolute inset-x-6 top-5 flex justify-between font-mono text-[10px] md:text-[11px] tracking-[0.2em] uppercase">
              <div className="flex flex-col gap-1">
                <span className="text-white/85">Mission GS-01</span>
                <span className="text-white/35">Deep space exploration</span>
                {/* 은하 색 선택 */}
                <div className="pointer-events-auto mt-3 flex items-center gap-2.5">
                  <span className="text-white/35">Spectrum</span>
                  {SPECTRUMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSpectrum(item)}
                      aria-label={item.label}
                      aria-pressed={item.id === spectrum.id}
                      title={item.label}
                      className={`h-3 w-3 rounded-full transition-transform hover:scale-125 ${item.swatch} ${item.id === spectrum.id ? "ring-1 ring-white ring-offset-2 ring-offset-black" : "opacity-60"}`}
                    />
                  ))}
                </div>
              </div>
              <div className="hidden sm:flex gap-8 text-right">
                <Telemetry label="RA" value={ra} />
                <Telemetry label="DEC" value={dec} />
              </div>
            </div>

            {/* 하단 HUD */}
            <div className="absolute inset-x-6 bottom-5 flex items-end justify-between font-mono text-[10px] md:text-[11px] tracking-[0.2em] uppercase">
              <div className="flex gap-8">
                <Telemetry label="Distance" value={distance} unit="ly" />
                <Telemetry label="Velocity" value={velocity} unit="c" />
                <div className="hidden md:block">
                  <Telemetry label="Status" value={status} />
                </div>
              </div>
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block text-white/50"
              >
                Scroll to explore ↓
              </motion.span>
            </div>
          </div>

          {/* 헤드라인 */}
          <motion.div
            style={{ y: headlineY, opacity: headlineOpacity }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 font-mono text-[11px] tracking-[0.25em] text-white/70 uppercase backdrop-blur"
            >
              Software Engineer · Seoul
            </motion.span>
            <h1 className="font-display text-[10.5vw] md:text-[8.5vw] font-extrabold leading-[0.9] tracking-[-0.04em]">
              {HEADLINE.map((word, i) => (
                <span key={word} className="-mb-[0.18em] block overflow-hidden">
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 1.1,
                      delay: 0.3 + i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block pb-[0.18em] bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-4 font-serif text-xl md:text-3xl italic text-white/60"
            >
              exploring the universe of software
            </motion.p>
          </motion.div>
        </motion.div>
      </section>

      {/* About */}
      <section
        id="about"
        className="relative w-full bg-space px-6 md:px-16 py-40 md:py-56"
      >
        <div className="mx-auto max-w-6xl">
          <p className="mb-10 font-mono text-xs tracking-[0.25em] text-white/40 uppercase">
            (01) Origin · About
          </p>
          <BlurText
            text="개발이란, 사용자가 만족하는 방향으로 계속 변화해야 한다고 생각합니다."
            animateBy="word"
            className="font-display text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.25] tracking-[-0.03em] text-white break-keep"
            delay={60}
            direction="bottom"
          />
          <BlurText
            text="그래서 화면에서 시작해 그 뒤의 서버와 데이터까지, 사용자 경험에 닿는 모든 곳을 직접 다룹니다."
            animateBy="word"
            className="mt-8 font-display text-2xl md:text-4xl lg:text-5xl font-normal leading-[1.3] tracking-[-0.03em] text-white/35 break-keep"
            delay={60}
            direction="bottom"
          />
        </div>
      </section>
    </>
  );
};
