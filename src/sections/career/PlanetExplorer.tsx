"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import Galaxy from "@/components/ui/Galaxy";
import type { Experience, Project, StarMagnitude } from "./types";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
// 빨려 들어가듯 점점 빨라지는 곡선
const EASE_IN_EXPO = [0.7, 0, 0.84, 0] as const;

interface PlanetTheme {
  code: string;
  // 행성 표면
  body: string;
  // 궤도 화면의 행성 빛 번짐
  glow: string;
  // 하늘 화면의 지평선 대기 빛
  atmosphere: string;
  // 하늘 배경 은하의 색조와 채도 (첫 화면 Spectrum 프리셋과 같은 값)
  hueShift: number;
  saturation: number;
  ring: boolean;
}

const PLANET_THEMES: Record<string, PlanetTheme> = {
  traverse: {
    code: "TRV-01",
    body: "bg-[radial-gradient(circle_at_32%_28%,#e0e7ff_0%,#a5b4fc_18%,#6366f1_42%,#312e81_72%,#0c0a24_100%)]",
    glow: "shadow-[0_0_90px_10px_rgba(99,102,241,0.35)]",
    atmosphere: "shadow-[0_-20px_160px_50px_rgba(129,140,248,0.45)]",
    // Aurora
    hueShift: 150,
    saturation: 0.55,
    ring: true,
  },
  costa: {
    code: "CST-02",
    body: "bg-[radial-gradient(circle_at_32%_28%,#fff1e6_0%,#fdba74_20%,#f97316_45%,#7c2d12_75%,#1c0a04_100%)]",
    glow: "shadow-[0_0_90px_10px_rgba(249,115,22,0.3)]",
    atmosphere: "shadow-[0_-20px_160px_50px_rgba(251,146,60,0.4)]",
    // Solar
    hueShift: 25,
    saturation: 0.5,
    ring: false,
  },
};

const getTheme = (id: string): PlanetTheme =>
  PLANET_THEMES[id] ?? PLANET_THEMES.traverse;

// 행성 그림자 면
const PLANET_SHADE =
  "bg-[radial-gradient(circle_at_30%_25%,transparent_38%,rgba(0,0,0,0.75)_82%)]";

// 프로젝트가 많을 때: 하늘 전체에 불규칙하게 흩뿌린 위치
const LAYOUT_LARGE = [
  "left-[46%] top-[27%]",
  "left-[17%] top-[22%]",
  "left-[73%] top-[49%]",
  "left-[29%] top-[55%]",
  "left-[85%] top-[19%]",
  "left-[57%] top-[61%]",
  "left-[9%] top-[44%]",
  "left-[64%] top-[14%]",
];

// 프로젝트가 적을 때
const LAYOUT_SMALL = [
  "left-[22%] top-[48%]",
  "left-[47%] top-[20%]",
  "left-[74%] top-[52%]",
  "left-[84%] top-[22%]",
];

const getLayout = (count: number): string[] =>
  count <= LAYOUT_SMALL.length ? LAYOUT_SMALL : LAYOUT_LARGE;

interface StarStyle {
  // 별 버튼(클릭 영역)과 빛 번짐 크기
  button: string;
  // 빛 번짐 색과 세기
  halo: string;
  // 별 중심
  core: string;
  // 십자 빛살
  spikeX: string;
  spikeY: string;
  // 빛 번짐 깜빡임 범위
  haloOpacity: number[];
  // 별 번호와 이름
  code: string;
  label: string;
}

// 등급별 별 모양: 1등성일수록 크고 밝다
const STAR_STYLES: Record<StarMagnitude, StarStyle> = {
  1: {
    button: "h-32 w-32",
    halo: "bg-[radial-gradient(circle,rgba(255,255,255,0.8)_0%,rgba(190,205,255,0.35)_28%,transparent_68%)]",
    core: "h-5 w-5 shadow-[0_0_30px_12px_rgba(255,255,255,0.9),0_0_70px_24px_rgba(170,190,255,0.45)]",
    spikeX: "w-40 via-white group-hover:w-48",
    spikeY: "h-40 via-white group-hover:h-48",
    haloOpacity: [0.7, 1, 0.7],
    code: "text-[11px] text-white/70",
    label: "text-base font-semibold text-white",
  },
  2: {
    button: "h-[72px] w-[72px]",
    halo: "bg-[radial-gradient(circle,rgba(255,255,255,0.55)_0%,rgba(190,205,255,0.15)_35%,transparent_65%)]",
    core: "h-3 w-3 shadow-[0_0_18px_6px_rgba(255,255,255,0.75)]",
    spikeX: "w-20 via-white/75 group-hover:w-24",
    spikeY: "h-20 via-white/75 group-hover:h-24",
    haloOpacity: [0.4, 0.85, 0.4],
    code: "text-[10px] text-white/55",
    label: "text-sm text-white/80",
  },
  3: {
    button: "h-11 w-11",
    halo: "bg-[radial-gradient(circle,rgba(255,255,255,0.35)_0%,transparent_62%)]",
    core: "h-2 w-2 shadow-[0_0_9px_3px_rgba(255,255,255,0.55)]",
    spikeX: "w-9 via-white/45 group-hover:w-14",
    spikeY: "h-9 via-white/45 group-hover:h-14",
    haloOpacity: [0.25, 0.6, 0.25],
    code: "text-[10px] text-white/40",
    label: "text-xs text-white/55",
  },
};

// 하늘을 끌어 둘러볼 수 있는 범위(px). 하늘 레이어는 화면보다 사방 240px 넓다(-inset-[240px])
const SKY_DRAG_LIMIT = { left: -200, right: 200, top: -160, bottom: 160 };

const toEntryCode = (index: number): string =>
  `M-${String(index + 1).padStart(2, "0")}`;

/* ───────────────────────── 궤도 화면 ───────────────────────── */

interface PlanetCardProps {
  experience: Experience;
  index: number;
  onLand: (rect: DOMRect) => void;
}

// 궤도를 도는 행성 하나
const PlanetCard = ({ experience, index, onLand }: PlanetCardProps) => {
  const theme = getTheme(experience.id);
  const discRef = useRef<HTMLDivElement>(null);

  const handleClick = () => {
    if (discRef.current) onLand(discRef.current.getBoundingClientRect());
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group flex flex-col items-center text-center"
    >
      <div className="relative aspect-square w-[min(62vw,300px)]">
        {/* 궤도와 위성 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40 + index * 15, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-[16%] rounded-full border border-dashed border-white/12"
        >
          <span className="absolute top-1/2 -left-1 h-2 w-2 -translate-y-1/2 rounded-full bg-white/70 shadow-[0_0_8px_2px_rgba(255,255,255,0.5)]" />
        </motion.div>

        {/* 고리 뒤쪽 절반 */}
        {theme.ring && (
          <div className="absolute inset-0 -rotate-[16deg]">
            <div className="absolute top-1/2 left-1/2 h-[34%] w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-[3px] border-white/20" />
          </div>
        )}

        {/* 행성 */}
        <div
          ref={discRef}
          className={`absolute inset-[6%] overflow-hidden rounded-full ${theme.body} ${theme.glow} transition-transform duration-700 group-hover:scale-[1.05]`}
        >
          {theme.ring && (
            <div className="absolute inset-0 bg-[repeating-linear-gradient(-14deg,rgba(255,255,255,0.07)_0px,rgba(255,255,255,0.07)_7px,transparent_7px,transparent_20px)]" />
          )}
          <div className={`absolute inset-0 ${PLANET_SHADE}`} />
        </div>

        {/* 고리 앞쪽 절반: 아래 반만 잘라 행성 앞에 겹친다 */}
        {theme.ring && (
          <div className="pointer-events-none absolute inset-0 -rotate-[16deg]">
            <div className="absolute top-1/2 -left-1/4 h-[17%] w-[150%] overflow-hidden">
              <div className="absolute -top-full left-0 h-[200%] w-full rounded-[50%] border-[3px] border-white/30 shadow-[0_0_20px_rgba(165,180,252,0.25)]" />
            </div>
          </div>
        )}
      </div>

      <p className="mt-14 font-mono text-[11px] tracking-[0.25em] text-white/40 uppercase">
        {theme.code} · {experience.period}
      </p>
      <h3 className="mt-3 font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-[-0.03em] break-keep">
        {experience.company}
      </h3>
      <p className="mt-2 text-sm text-white/60">{experience.role}</p>
      <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-mono text-[11px] tracking-[0.2em] text-white/80 uppercase transition-colors group-hover:bg-white group-hover:text-black">
        Land · {experience.projects.length} signals
        <ArrowRight size={14} />
      </span>
    </button>
  );
};

/* ───────────────────────── 착륙 연출 ───────────────────────── */

interface WarpState {
  id: string;
  rect: DOMRect;
}

interface WarpTransitionProps {
  warp: WarpState;
  onCovered: () => void;
}

// 누른 행성이 화면 전체를 덮을 때까지 커지며 빨려 들어가는 연출
const WarpTransition = ({ warp, onCovered }: WarpTransitionProps) => {
  const theme = getTheme(warp.id);
  const { rect } = warp;
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  // 행성 중심에서 가장 먼 화면 모서리까지 덮을 배율
  const farthest = Math.max(
    Math.hypot(cx, cy),
    Math.hypot(window.innerWidth - cx, cy),
    Math.hypot(cx, window.innerHeight - cy),
    Math.hypot(window.innerWidth - cx, window.innerHeight - cy),
  );
  const scale = (farthest / (rect.width / 2)) * 1.15;

  return (
    <motion.div
      className="fixed inset-0 z-[55]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* 주변이 어두워지며 시야가 좁아진다 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 bg-[radial-gradient(circle,transparent_0%,rgba(0,0,0,0.85)_70%)]"
      />
      {/* 런타임에 측정한 행성 위치·크기는 모션 값으로만 전달한다 */}
      <motion.div
        initial={{
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
          scale: 1,
        }}
        animate={{ scale }}
        transition={{ duration: 1.05, ease: EASE_IN_EXPO }}
        onAnimationComplete={onCovered}
        className={`absolute top-0 left-0 overflow-hidden rounded-full ${theme.body}`}
      >
        <div className={`absolute inset-0 ${PLANET_SHADE}`} />
      </motion.div>
    </motion.div>
  );
};

/* ───────────────────────── 오른쪽 패널 ───────────────────────── */

const panelContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};

const panelLine = {
  hidden: { opacity: 0, x: 12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

interface PanelShellProps {
  title: string;
  contentKey: string;
  onClose: () => void;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

// 탐사 로그와 행성 정보가 공통으로 쓰는 패널 틀
const PanelShell = ({ title, contentKey, onClose, footer, children }: PanelShellProps) => (
  <motion.aside
    initial={{ x: "100%" }}
    animate={{ x: 0 }}
    exit={{ x: "100%" }}
    transition={{ duration: 0.5, ease: EASE_OUT }}
    className="absolute inset-y-0 right-0 z-30 flex w-full flex-col border-l border-white/10 bg-[#06060b]/92 backdrop-blur-xl md:w-[560px]"
  >
    {/* 스캔라인 */}
    <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.025)_0px,rgba(255,255,255,0.025)_1px,transparent_1px,transparent_3px)]" />

    <header className="relative flex items-center justify-between border-b border-white/10 px-6 py-4 md:px-8">
      <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-white/70 uppercase">
        <motion.span
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="h-1.5 w-1.5 rounded-full bg-red-500"
        />
        {title}
      </p>
      <button
        type="button"
        onClick={onClose}
        aria-label="패널 닫기"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:bg-white hover:text-black"
      >
        <X size={16} />
      </button>
    </header>

    <div className="relative flex-1 overflow-y-auto px-6 py-8 md:px-8">
      <motion.div
        key={contentKey}
        variants={panelContainer}
        initial="hidden"
        animate="visible"
      >
        {children}
      </motion.div>
    </div>

    {footer}
  </motion.aside>
);

interface MetaItem {
  label: string;
  value: string;
  accent?: boolean;
}

// 패널 상단의 기록 메타 정보
const MetaGrid = ({ items }: { items: MetaItem[] }) => (
  <motion.dl
    variants={panelLine}
    className="grid grid-cols-2 gap-x-6 gap-y-3 font-mono text-[11px] tracking-[0.15em] uppercase"
  >
    {items.map((item) => (
      <div key={item.label}>
        <dt className="text-white/35">{item.label}</dt>
        <dd className={`mt-1 ${item.accent ? "text-emerald-300/90" : "text-white/85"}`}>
          {item.value}
        </dd>
      </div>
    ))}
  </motion.dl>
);

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <motion.p
    variants={panelLine}
    className="mt-10 font-mono text-[11px] tracking-[0.2em] text-white/40 uppercase"
  >
    {children}
  </motion.p>
);

// 홀로그램 리포트를 이루는 타일 격자 (12 x 8)
const TILE_COLS = 12;
const TILE_ROWS = 8;
const TILES = Array.from({ length: TILE_COLS * TILE_ROWS }, (_, i) => {
  const col = i % TILE_COLS;
  const row = Math.floor(i / TILE_COLS);
  // 렌더마다 바뀌지 않는 결정적 흔들림 값
  const jitter = ((i * 73) % 29) / 29;
  return { id: i, delay: (col + row) * 0.01 + jitter * 0.08 };
});

// 장식용 신호 막대
const SIGNAL_BARS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  duration: 0.8 + ((i * 37) % 11) / 10,
}));

// 리포트 내용이 깜빡이며 나타나는 순서
const holoContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.01, delayChildren: 0.2 } },
};

const holoLine = {
  hidden: { opacity: 0, y: 6, filter: "blur(4px)" },
  visible: {
    opacity: [0, 1, 0.35, 1],
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.22, times: [0, 0.3, 0.5, 1] },
  },
};

const HoloLabel = ({ children }: { children: React.ReactNode }) => (
  <motion.p
    variants={holoLine}
    className="font-mono text-[10px] tracking-[0.25em] text-cyan-300/60 uppercase"
  >
    {children}
  </motion.p>
);

interface HoloReportProps {
  experience: Experience;
  project: Project;
  index: number;
  onClose: () => void;
  onMove: (index: number) => void;
}

// 별을 눌렀을 때 눈앞에 조립되는 홀로그램 탐사 리포트
const HoloReport = ({ experience, project, index, onClose, onMove }: HoloReportProps) => {
  const theme = getTheme(experience.id);
  const total = experience.projects.length;

  // 생성 진행률 표시
  const progress = useMotionValue(0);
  const percent = useTransform(progress, (v) =>
    `${String(Math.round(v)).padStart(3, "0")}%`,
  );
  const [compiled, setCompiled] = useState(false);

  useEffect(() => {
    const controls = animate(progress, 100, {
      duration: 0.5,
      ease: "easeOut",
      onComplete: () => setCompiled(true),
    });
    return () => controls.stop();
  }, [progress]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scaleY: 0.02, transition: { duration: 0.18, ease: "easeIn" } }}
      className="relative h-[min(86vh,720px)] w-[min(94vw,980px)]"
    >
      {/* 모자이크 타일: 대각선 방향으로 번쩍이며 깔린다 */}
      <div className="absolute inset-0 grid grid-cols-12 grid-rows-8">
        {TILES.map((tile) => (
          <motion.span
            key={tile.id}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{
              opacity: [0, 1, 1],
              scale: [0.4, 1.06, 1],
              backgroundColor: [
                "rgba(103,232,249,0.75)",
                "rgba(103,232,249,0.3)",
                "rgba(4,14,20,0.9)",
              ],
            }}
            transition={{ duration: 0.24, delay: tile.delay, times: [0, 0.4, 1], ease: "easeOut" }}
            className="border border-cyan-200/[0.05]"
          />
        ))}
      </div>

      {/* 위에서 아래로 한 번 훑는 스캔 빛 */}
      <motion.div
        initial={{ top: "-15%" }}
        animate={{ top: "110%" }}
        transition={{ duration: 0.5, ease: "linear" }}
        className="pointer-events-none absolute inset-x-0 z-20 h-24 bg-gradient-to-b from-transparent via-cyan-300/25 to-transparent"
      />
      {/* 홀로그램 줄무늬 */}
      <div className="pointer-events-none absolute inset-0 z-20 bg-[repeating-linear-gradient(0deg,rgba(103,232,249,0.035)_0px,rgba(103,232,249,0.035)_1px,transparent_1px,transparent_3px)]" />

      {/* 모서리 표시 */}
      <span className="absolute -top-px -left-px z-20 h-5 w-5 border-t-2 border-l-2 border-cyan-300/80" />
      <span className="absolute -top-px -right-px z-20 h-5 w-5 border-t-2 border-r-2 border-cyan-300/80" />
      <span className="absolute -bottom-px -left-px z-20 h-5 w-5 border-b-2 border-l-2 border-cyan-300/80" />
      <span className="absolute -right-px -bottom-px z-20 h-5 w-5 border-r-2 border-b-2 border-cyan-300/80" />

      {/* 리포트 본문 */}
      <div className="relative z-10 flex h-full flex-col">
        <header className="flex items-center justify-between border-b border-cyan-300/15 px-5 py-3.5 md:px-7">
          <p className="flex items-center gap-2 font-mono text-[10px] md:text-[11px] tracking-[0.2em] text-cyan-200/90 uppercase">
            <motion.span
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="h-1.5 w-1.5 rounded-full bg-cyan-300"
            />
            Holo-report // {theme.code} / {toEntryCode(index)}
          </p>
          <div className="flex items-center gap-4">
            <p className="font-mono text-[10px] md:text-[11px] tracking-[0.2em] uppercase">
              {compiled ? (
                <span className="text-emerald-300/90">Report compiled</span>
              ) : (
                <span className="text-cyan-200/80">
                  Compiling <motion.span>{percent}</motion.span>
                </span>
              )}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="리포트 닫기"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-300/30 text-cyan-100/80 transition-colors hover:bg-cyan-200 hover:text-black"
            >
              <X size={16} />
            </button>
          </div>
        </header>

        <motion.div
          variants={holoContainer}
          initial="hidden"
          animate="visible"
          className="grid flex-1 gap-8 overflow-y-auto px-5 py-6 md:grid-cols-[260px_1fr] md:gap-10 md:overflow-hidden md:px-7 md:py-8"
        >
          {/* 왼쪽: 식별 정보 */}
          <div className="flex flex-col gap-6">
            <motion.div variants={holoLine}>
              <p className="font-mono text-[10px] tracking-[0.25em] text-cyan-300/60 uppercase">
                Signal
              </p>
              <p className="mt-2 font-display text-2xl font-extrabold leading-[1.1] tracking-[-0.03em] text-cyan-50 break-keep">
                {project.short}
              </p>
            </motion.div>

            <motion.dl
              variants={holoLine}
              className="grid grid-cols-2 gap-x-4 gap-y-3 font-mono text-[10px] tracking-[0.15em] uppercase md:grid-cols-1"
            >
              {[
                { label: "Entry", value: `${toEntryCode(index)} / ${String(total).padStart(2, "0")}` },
                { label: "Planet", value: theme.code },
                { label: "Period", value: experience.period },
                { label: "Magnitude", value: String(project.magnitude) },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="text-cyan-300/50">{item.label}</dt>
                  <dd className="mt-1 text-cyan-50/90">{item.value}</dd>
                </div>
              ))}
            </motion.dl>

            {/* 신호 파형 */}
            <motion.div variants={holoLine} className="hidden h-10 items-end gap-[3px] md:flex">
              {SIGNAL_BARS.map((bar) => (
                <motion.span
                  key={bar.id}
                  animate={{ scaleY: [0.2, 1, 0.45, 0.8, 0.2] }}
                  transition={{ duration: bar.duration, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-[3px] origin-bottom bg-cyan-300/50"
                />
              ))}
            </motion.div>
          </div>

          {/* 오른쪽: 기록 내용 */}
          <div className="min-h-0 md:overflow-y-auto md:pr-2">
            <motion.div variants={holoLine} className="flex items-start gap-3">
              <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-300/30 text-cyan-100/90">
                {project.icon}
              </span>
              <h4 className="font-heading-kr text-2xl md:text-[28px] font-bold leading-snug tracking-[-0.02em] text-white break-keep">
                {project.title}
              </h4>
            </motion.div>

            <div className="mt-8">
              <HoloLabel>Objective</HoloLabel>
              <motion.p
                variants={holoLine}
                className="mt-3 text-[15px] leading-relaxed text-white/75 break-keep"
              >
                {project.description}
              </motion.p>
            </div>

            <div className="mt-8">
              <HoloLabel>Field notes</HoloLabel>
              <div className="mt-4 space-y-6">
                {project.tasks.map((task, taskIndex) => (
                  <motion.div key={task.text} variants={holoLine}>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-300/45">
                      NOTE {String(taskIndex + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-1.5 text-[15px] font-semibold text-white/90 break-keep">
                      {task.text}
                    </p>
                    {task.details && (
                      <ul className="mt-3 space-y-2 border-l border-cyan-300/20 pl-4">
                        {task.details.map((detail) => (
                          <li key={detail} className="text-sm leading-relaxed text-white/60 break-keep">
                            {detail}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {project.links && (
              <motion.div variants={holoLine} className="mt-8 flex flex-wrap gap-2">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 px-4 py-2 text-sm text-cyan-50/90 transition-colors hover:bg-cyan-200 hover:text-black"
                  >
                    {link.label}
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* 이전·다음 리포트 */}
        <footer className="flex items-center justify-between border-t border-cyan-300/15 px-5 py-3.5 font-mono text-[11px] tracking-[0.2em] uppercase md:px-7">
          <button
            type="button"
            onClick={() => onMove(index - 1)}
            disabled={index === 0}
            className="inline-flex items-center gap-2 text-cyan-100/80 transition-colors hover:text-white disabled:text-white/15"
          >
            <ArrowLeft size={14} />
            Prev
          </button>
          <button
            type="button"
            onClick={() => onMove(index + 1)}
            disabled={index === total - 1}
            className="inline-flex items-center gap-2 text-cyan-100/80 transition-colors hover:text-white disabled:text-white/15"
          >
            Next
            <ArrowRight size={14} />
          </button>
        </footer>
      </div>
    </motion.div>
  );
};

interface DossierPanelProps {
  experience: Experience;
  onClose: () => void;
}

// 행성(회사) 정보
const DossierPanel = ({ experience, onClose }: DossierPanelProps) => {
  const theme = getTheme(experience.id);

  return (
    <PanelShell title="Planet dossier" contentKey="dossier" onClose={onClose}>
      <MetaGrid
        items={[
          { label: "Planet", value: theme.code },
          { label: "Period", value: experience.period },
          { label: "Signals", value: String(experience.projects.length).padStart(2, "0") },
          { label: "Role", value: experience.role.split(" (")[0] },
        ]}
      />

      <motion.div variants={panelLine} className="my-7 h-px bg-white/10" />

      <motion.h4
        variants={panelLine}
        className="font-heading-kr text-2xl md:text-[28px] font-bold tracking-[-0.02em] break-keep"
      >
        {experience.company}
      </motion.h4>
      <motion.p variants={panelLine} className="mt-2 text-sm text-white/60">
        {experience.role}
      </motion.p>

      <SectionLabel>Survey</SectionLabel>
      <motion.p
        variants={panelLine}
        className="mt-3 text-[15px] leading-relaxed text-white/70 break-keep"
      >
        {experience.companyDescription}
      </motion.p>
      <motion.p
        variants={panelLine}
        className="mt-3 text-[15px] leading-relaxed text-white/70 break-keep"
      >
        {experience.roleDescription}
      </motion.p>

      <SectionLabel>Equipment</SectionLabel>
      <motion.ul variants={panelLine} className="mt-4 flex flex-wrap gap-1.5">
        {experience.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-white/12 px-3 py-1 text-xs text-white/70"
          >
            {skill}
          </li>
        ))}
      </motion.ul>
    </PanelShell>
  );
};

/* ───────────────────────── 하늘 화면 ───────────────────────── */

// 오른쪽 패널에 무엇이 열려 있는지: 프로젝트 번호 또는 행성 정보
type PanelSelection = number | "dossier" | null;

interface SkyViewProps {
  experience: Experience;
  selection: PanelSelection;
  onSelect: (selection: PanelSelection) => void;
  onLeave: () => void;
  onEntered: () => void;
}

// 행성에 착륙해 올려다본 밤하늘: 프로젝트가 별로 흩어져 있다
const SkyView = ({ experience, selection, onSelect, onLeave, onEntered }: SkyViewProps) => {
  const theme = getTheme(experience.id);
  const layout = getLayout(experience.projects.length);
  const activeProject =
    typeof selection === "number" ? experience.projects[selection] : undefined;

  // 하늘 드래그 위치. 지평선은 덜 움직여 원근감을 준다
  const skyX = useMotionValue(0);
  const skyY = useMotionValue(0);
  const horizonX = useTransform(skyX, (v) => v * 0.3);
  const draggedRef = useRef(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.25 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.9, ease: EASE_OUT }}
      onAnimationComplete={onEntered}
      className="fixed inset-0 z-[55] overflow-hidden bg-[radial-gradient(ellipse_at_50%_100%,#16152b_0%,#050507_65%)]"
    >
      {/* 끌어서 둘러볼 수 있는 하늘: 화면보다 넓게 깔아 둔다 */}
      <motion.div
        drag
        dragConstraints={SKY_DRAG_LIMIT}
        dragElastic={0.12}
        dragTransition={{ power: 0.25, timeConstant: 260 }}
        onPointerDown={() => {
          draggedRef.current = false;
        }}
        onDragStart={() => {
          draggedRef.current = true;
        }}
        style={{ x: skyX, y: skyY }}
        className="absolute -inset-[240px] cursor-grab active:cursor-grabbing"
      >
        {/* 밤하늘: 은하 별 */}
          <div className="absolute inset-0">
            <Galaxy
              hueShift={theme.hueShift}
              saturation={theme.saturation}
              density={1.8}
              glowIntensity={0.25}
              twinkleIntensity={0.7}
              rotationSpeed={0.01}
              starSpeed={0.08}
              mouseRepulsion={false}
              mouseInteraction={false}
            />
          </div>

        {/* 화면 크기 영역: 별 위치의 기준 */}
        <div className="absolute inset-[240px]">
              {/* 프로젝트 별 */}
              {experience.projects.map((project, index) => {
                const position = layout[index];
                if (!position) return null;
                const isActive = index === selection;
                const star = STAR_STYLES[project.magnitude];
                return (
                  <motion.button
                    key={project.title}
                    type="button"
                    onClick={() => {
                      // 하늘을 끌다가 놓은 경우는 선택으로 보지 않는다
                      if (!draggedRef.current) onSelect(index);
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.09, ease: EASE_OUT }}
                    aria-label={project.title}
                    className={`group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center ${star.button} ${position}`}
                  >
                    {/* 빛 번짐 */}
                    <motion.span
                      animate={{ opacity: star.haloOpacity, scale: [1, 1.5, 1] }}
                      transition={{ duration: 2.4 + (index % 3) * 0.7, repeat: Infinity, ease: "easeInOut" }}
                      className={`absolute inset-0 rounded-full ${star.halo}`}
                    />
                    {/* 십자 빛살 */}
                    <span className={`absolute h-px bg-gradient-to-r from-transparent to-transparent transition-all duration-300 ${star.spikeX}`} />
                    <span className={`absolute w-px bg-gradient-to-b from-transparent to-transparent transition-all duration-300 ${star.spikeY}`} />
                    <span
                      className={`relative rounded-full bg-white transition-transform duration-300 group-hover:scale-150 ${star.core} ${isActive ? "scale-150" : ""}`}
                    />
                    {isActive && (
                      <span className="absolute inset-1 rounded-full border border-white/60" />
                    )}
                    {/* 별 이름 */}
                    <span className="pointer-events-none absolute top-full left-1/2 flex -translate-x-1/2 flex-col items-center whitespace-nowrap">
                      <span className={`font-mono tracking-[0.2em] ${star.code}`}>
                        {toEntryCode(index)}
                      </span>
                      <span
                        className={`hidden transition-colors group-hover:text-white md:block ${star.label} ${isActive ? "text-white" : ""}`}
                      >
                        {project.short}
                      </span>
                    </span>
                  </motion.button>
                );
              })}
        </div>
      </motion.div>

      {/* 행성 지평선 */}
      <motion.div
        initial={{ y: "30%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.2, delay: 0.2, ease: EASE_OUT }}
        style={{ x: horizonX }}
        className={`pointer-events-none absolute top-[80%] left-1/2 aspect-square w-[260%] -translate-x-1/2 overflow-hidden rounded-full md:w-[220%] ${theme.body} ${theme.atmosphere}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0.72)_8%)]" />
      </motion.div>

      {/* 상단 정보 */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between p-5 md:p-8">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onLeave}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 font-mono text-[11px] tracking-[0.2em] text-white/80 uppercase backdrop-blur transition-colors hover:bg-white hover:text-black"
          >
            <ArrowLeft size={14} />
            Orbit
          </button>
          <button
            type="button"
            onClick={() => onSelect("dossier")}
            className="rounded-full border border-white/15 bg-black/40 px-4 py-2 font-mono text-[11px] tracking-[0.2em] text-white/80 uppercase backdrop-blur transition-colors hover:bg-white hover:text-black"
          >
            Dossier
          </button>
        </div>
        <div className="text-right font-mono text-[10px] md:text-[11px] tracking-[0.2em] uppercase">
          <p className="text-white/85">{theme.code} · Surface view</p>
          <p className="mt-1 text-white/35">
            {experience.projects.length} signals detected
          </p>
        </div>
      </div>

      {/* 하단: 행성 이름 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-5 md:p-8">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-white/55 uppercase">
            {experience.period}
          </p>
          <p className="mt-1 font-display text-3xl md:text-6xl font-extrabold tracking-[-0.03em] break-keep">
            {experience.company}
          </p>
        </div>
        <p className="hidden font-mono text-[11px] tracking-[0.2em] text-white/55 uppercase md:block">
          Drag to look around · Select a star
        </p>
      </div>

      {/* 홀로그램 리포트: 하늘을 어둡게 하고 가운데에 생성 */}
      <AnimatePresence>
        {activeProject && typeof selection === "number" && (
          <motion.div
            key="holo-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.22, delay: 0.08 } }}
            onClick={() => onSelect(null)}
            className="absolute inset-0 z-30 flex items-center justify-center bg-black/55"
          >
            <div onClick={(event) => event.stopPropagation()}>
              <AnimatePresence mode="wait">
                <HoloReport
                  key={selection}
                  experience={experience}
                  project={activeProject}
                  index={selection}
                  onClose={() => onSelect(null)}
                  onMove={onSelect}
                />
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selection === "dossier" && (
          <DossierPanel key="dossier" experience={experience} onClose={() => onSelect(null)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* ───────────────────────── 전체 ───────────────────────── */

interface PlanetExplorerProps {
  experiences: Experience[];
}

// 행성(회사) 선택 → 착륙 → 밤하늘(프로젝트 별) → 탐사 로그(프로젝트 상세)
export default function PlanetExplorer({ experiences }: PlanetExplorerProps) {
  const [warp, setWarp] = useState<WarpState | null>(null);
  const [planetId, setPlanetId] = useState<string | null>(null);
  const [selection, setSelection] = useState<PanelSelection>(null);
  const planet = experiences.find((exp) => exp.id === planetId);
  const isImmersive = warp !== null || planetId !== null;

  const land = (id: string, rect: DOMRect) => {
    setSelection(null);
    setWarp({ id, rect });
  };

  const leave = () => {
    setPlanetId(null);
    setSelection(null);
  };

  // 전체 화면 탐사 중에는 페이지 스크롤을 막는다
  useEffect(() => {
    if (!isImmersive) return;
    const root = document.documentElement;
    root.classList.add("overflow-hidden");
    return () => root.classList.remove("overflow-hidden");
  }, [isImmersive]);

  // Esc: 패널 닫기 → 궤도로 복귀
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (selection !== null) setSelection(null);
      else if (planetId !== null) setPlanetId(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [planetId, selection]);

  return (
    <div className="mt-20 md:mt-28">
      <p className="mb-16 text-center font-mono text-[11px] tracking-[0.25em] text-white/40 uppercase">
        Select a planet to land
      </p>
      <div className="grid gap-24 md:grid-cols-2 md:gap-10">
        {experiences.map((experience, index) => (
          <PlanetCard
            key={experience.id}
            experience={experience}
            index={index}
            onLand={(rect) => land(experience.id, rect)}
          />
        ))}
      </div>

      <AnimatePresence>
        {warp && (
          <WarpTransition
            key="warp"
            warp={warp}
            onCovered={() => setPlanetId(warp.id)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {planet && (
          <SkyView
            key={planet.id}
            experience={planet}
            selection={selection}
            onSelect={setSelection}
            onLeave={leave}
            onEntered={() => setWarp(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
