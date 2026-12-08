"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Galaxy from "@/components/ui/Galaxy";
import {
  LayoutDashboard,
  QrCode,
  Armchair,
  Map,
  Shield,
  Bot,
  Users,
  KeyRound,
  Layers,
  Gauge,
  Globe,
} from "lucide-react";
import PlanetExplorer from "./PlanetExplorer";
import type { Experience } from "./types";

const EXPERIENCES: Experience[] = [
  {
    id: "traverse",
    company: "주식회사 Traverse",
    companyDescription:
      "블록체인 기반 가상자산 추적 및 AML(자금세탁방지) 솔루션을 개발하는 핀테크 기업. 국내 수사기관 및 금융기관에 가상자산 분석 도구를 제공합니다.",
    period: "2025.08 ~ Present",
    role: "Software Engineer (Frontend · Backend)",
    roleDescription:
      "가상자산 추적·컴플라이언스 서비스 TranSight의 고객용 웹, 운영 Admin, 랜딩 사이트 프론트엔드를 담당하고 있습니다. 2026년부터는 Spring Boot 백엔드와 LLM 기반 분석 기능까지 맡아 서버와 화면을 함께 개발하고 있습니다.",
    icon: "🪙",
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
      "D3 · Canvas",
      "Spring Boot",
      "Redis",
      "LLM (Gemini)",
    ],
    projects: [
      {
        title:
          "수사기관 - 거래소 간 자산 동결·정보 요청 시스템(IAAN) 구축 및 리팩터링",
        short: "IAAN",
        magnitude: 1,
        icon: <Shield size={20} />,
        description:
          "수사기관이 거래소에 지갑 자산 동결과 정보 제공을 요청하고, 거래소가 처리·반려하는 기관 간 업무를 웹으로 처음 구축했습니다. 프론트엔드 주 개발자로 해당 영역 커밋의 약 75%를 작성했습니다.",
        tasks: [
          {
            text: "임시 동결부터 해제까지 다단계 처리 흐름 구현",
            details: [
              "임시 동결 → 공식 동결, 기간 연장, 무기한 동결, 해제, 반려, 임시저장 흐름 구현",
              "기관 유형별 권한·화면 분기, 처리 단계 OTP 인증, 작성 중 이탈 방지",
              "첨부 파일 종단간 암호화(ECDH + AES) 연동, 공식 요청서 HTML → A4 다중 페이지 PDF 변환",
              "PDF·Office(OLE2)·ZIP 파일 헤더를 직접 읽어 업로드 파일의 암호화 여부 판별",
            ],
          },
          {
            text: "레거시 코드 전면 리팩터링",
            details: [
              "JS 106개 파일을 TypeScript 113개로 전환하고 FSD 구조 적용",
              "Zustand store 3개를 React Hook Form + Zod 통합 스키마로 대체, 요청 유형별 검증 분기",
              "동결과 정보 요청에 중복으로 존재하던 작성·상세 화면을 하나로 통합",
            ],
          },
          {
            text: "보안 점검 대응(XSS)",
            details: [
              "댓글을 허용 요소만 남기는 화이트리스트 방식으로 DOM 재구성",
              "첨부 문서 PDF 변환을 sandbox iframe 안에서 렌더링, 보안 회귀 테스트 추가",
            ],
          },
        ],
      },
      {
        title: "LLM 기반 블록체인 분석 AI 어시스턴트 개발 (Backend · Frontend)",
        short: "AI Assistant",
        magnitude: 1,
        icon: <Bot size={20} />,
        description:
          "분석 맵에서 자연어로 주소·거래·위험 정보를 묻고 해설을 받는 기능을 서버 설계부터 화면까지 주도해 개발했습니다.",
        tasks: [
          {
            text: "서버가 통제하는 2단계 LLM 파이프라인 설계",
            details: [
              "LLM이 조회 계획 생성 → 서버 검증 → 기존 API 조회 → 마스킹 후 답변 생성 → 참조·수치 검증 후 원래 값 복원",
              "원본 주소·거래·금액을 모델에 직접 전달하지 않는 구조, AI 모듈은 DB에 직접 접근하지 않음",
              "요청당 LLM 2회·내부 API 4회·SQL 32회 상한, 모델 호출별 timeout과 token 한도 설정",
            ],
          },
          {
            text: "대화 상태·동시성 제어와 운영 관리",
            details: [
              "Redis + Lua로 대화 상태와 동시 실행 제어(충돌 409, 동시 실행 제한 429)",
              "독립 Gradle 모듈로 시작해 Intel 서비스에 통합, Gemini 기본·OpenAI 전환 가능하도록 추상화",
              "사용량 원장(예약 → 정산), 원문 암호화 감사 테이블, Admin 사용자별 AI 통계 API",
            ],
          },
          {
            text: "프론트엔드 계약 검증과 대화 화면",
            details: [
              "서버 응답을 런타임에 검증하는 계약 모듈과 Java 응답 fixture 대조 테스트",
              "탭·맵·세션 변경 시 이전 요청 무효화, 리포트 PDF에 AI 요약 표시",
            ],
          },
        ],
      },
      {
        title: "가상자산 거래 추적 Transaction Map 기능 고도화",
        short: "Transaction Map",
        magnitude: 2,
        icon: <Map size={20} />,
        description:
          "가상자산의 자금 흐름을 노드-엣지 그래프로 보여주는 핵심 분석 화면에서 체인별 시각화, 레이아웃 결함 수정, 신규 기능 개발을 맡았습니다.",
        tasks: [
          {
            text: "체인별 거래 구조 시각화",
            details: [
              "XRP Destination Tag 시각화와 그리드 점유 기반 노드 배치 알고리즘으로 노드 겹침 방지",
              "BTC 출금 엣지를 UTXO 유형(CHANGE, INTENDED, SWEEP)별로 구분해 렌더링과 SVG export에 반영",
            ],
          },
          {
            text: "D3 · Canvas 그래프 상호작용 결함 해결과 기능 추가",
            details: [
              "멀티 네트워크 맵에서 다른 네트워크의 같은 엔티티 노드가 끌려가던 문제, 영역 경계 드래그 떨림 해결",
              "SVG export, Undo 구조 개선, 맵 내 검색, 박스 드래그로 주소 일괄 추가",
              "1,000라인 이상 패널 컴포넌트를 데이터 훅·컬럼·섹션 단위로 분해",
              "주소 부가정보 조회를 6회에서 통합 API 1회로 줄이고, 처음 펼칠 때만 조회해 5분간 캐시",
            ],
          },
        ],
      },
      {
        title: "기관 동시접속 좌석(Seat) 제어와 기관 관리자 콘솔 (Backend · Frontend)",
        short: "Seat Control",
        magnitude: 2,
        icon: <Users size={20} />,
        description:
          "기관 단위 라이선스를 통제하는 동시접속 좌석 제어와, 기관 관리자가 계정·접속 정책을 관리하는 콘솔을 서버와 화면 모두 개발했습니다.",
        tasks: [
          {
            text: "분산 환경의 좌석 판정과 실시간 강제 로그아웃",
            details: [
              "Redisson 분산락으로 기관별 좌석 판정을 직렬화, 끊긴 세션은 스케줄러가 정리하고 토큰 무효화",
              "강제 로그아웃을 10초 polling에서 WebSocket + Redis Pub/Sub push로 전환해 다중 인스턴스에 전파",
              "생존 확인 ping 주기를 10초에서 300초로 늘려 요청 빈도 1/30로 감소",
            ],
          },
          {
            text: "기관 관리자 콘솔 신규 개발",
            details: [
              "좌석이 가득 찼을 때 내보낼 사용자를 선택하는 흐름, 우선 사용 시간 스케줄(드래그 편집·일괄 저장)",
              "KPI·DAU·히트맵 통계, 감사 로그 변경 전후 비교, 역할·메뉴 권한 가드, 서버 페이지네이션",
            ],
          },
        ],
      },
      {
        title: "인증·세션 아키텍처 재설계와 서비스 보안 강화",
        short: "Auth · Security",
        magnitude: 3,
        icon: <KeyRound size={20} />,
        description:
          "로그인을 서버 상태(status) 기반 계약으로 다시 설계하고, 보안 점검 지적 사항에 맞춰 서비스 간 인증과 권한을 강화했습니다.",
        tasks: [
          {
            text: "로그인·세션 흐름 재설계",
            details: [
              "일회성 인증 정보를 SHA-256 digest 키로 Redis에 저장하고 원자적으로 한 번만 소비",
              "서버 status 기준 로그인 흐름으로 전환하며 레거시 로그인 코드 2,028라인 제거",
              "탭 간 세션 동기화, 60분 비활성 화면 잠금(BroadcastChannel로 탭 간 공유)",
            ],
          },
          {
            text: "서비스 보안 강화",
            details: [
              "배치 서비스 전용 RS256 토큰, 경로 단위 API 허용 목록, Redis 기반 토큰 폐기 기록",
              "기관·역할별 자료 접근 권한 분리, 첨부 파일 저장 경로 밖 접근 차단",
            ],
          },
        ],
      },
      {
        title: "프론트엔드 아키텍처 현대화",
        short: "FE Architecture",
        magnitude: 3,
        icon: <Layers size={20} />,
        description:
          "고객용 웹과 운영 Admin의 레거시 JavaScript 코드를 TypeScript와 현재 라이브러리 구성으로 전환했습니다.",
        tasks: [
          {
            text: "고객용 웹(transight-v2)",
            details: [
              "소스 파일 JS 340개 · TS 0개 → JS 134개 · TS 390개, FSD 레이어 도입",
              "MUI 의존성 5개를 모두 제거하고 Radix로 전환, 라우트 단위 코드 스플리팅",
              "Knip으로 미사용 코드 107개 파일(-9,909라인)과 미사용 의존성 28개 제거",
            ],
          },
          {
            text: "운영 Admin",
            details: [
              "Next.js → Vite 이전, JSX 121개를 TypeScript로 전환",
              "react-query v3 → TanStack Query v5, MUI·SCSS·Emotion → Tailwind 4 + 디자인 시스템",
              "동시 토큰 갱신 경쟁 상태를 공유 Promise로 해결",
            ],
          },
        ],
      },
      {
        title: "운영 통계 대시보드와 쿼리 최적화 (Backend · Frontend)",
        short: "Ops Analytics",
        magnitude: 2,
        icon: <Gauge size={20} />,
        description:
          "기관·사용자별 서비스 이용 통계 API와 Admin 대시보드를 개발하고, 조회 시간 초과가 나던 통계 쿼리를 개선했습니다.",
        tasks: [
          {
            text: "통계 쿼리 최적화",
            details: [
              "사용자마다 테이블을 다시 스캔하던 N+1 순위 쿼리를 윈도우 함수 1회 집계로 바꿔 조회 시간 초과 해소",
              "개인정보 복호화는 페이지·상위 N명을 확정한 뒤에만 수행",
              "ClickHouse JDBC V1 → V2 마이그레이션으로 조회 장애 해결",
            ],
          },
          {
            text: "Admin 통계 대시보드",
            details: [
              "AI·WEB 사용 통계: 일별 추이·순위·비중 차트(Recharts), 기관→사용자 2단 표, 서버 페이징",
              "색각 이상 사용자도 구분 가능한 색상 조정, 브라우저 시간대와 무관한 한국 날짜 계산",
            ],
          },
        ],
      },
      {
        title: "기업 홈페이지 및 TranSight 랜딩 사이트 개발",
        short: "Landing Sites",
        magnitude: 2,
        icon: <Globe size={20} />,
        description:
          "Traverse 기업 홈페이지와 TranSight 랜딩 사이트를 개발했습니다. 랜딩 사이트는 처음부터 구축했고 전면 리뉴얼도 진행했습니다.",
        tasks: [
          {
            text: "Next.js 정적 배포 기반 랜딩 사이트",
            details: [
              "한/영 다국어 라우팅, 언어별 메타데이터와 hreflang sitemap, 정적 export와 빌드 후처리 스크립트",
              "Canvas 애니메이션 9종: 화면 밖에서는 루프 정지, 움직임 줄이기 설정 대응, 픽셀 비율 제한",
              "외부 뉴스 API에 timeout·캐시·동시 요청 합치기·URL 검증 적용, 문의 폼 중복 전송 방지",
              "디자인 시스템 이식, 라이트/다크 테마, 폰트 자체 호스팅",
            ],
          },
        ],
        links: [
          { label: "Traverse Homepage", url: "https://traverse.kr/" },
          {
            label: "TranSight Landing Page",
            url: "https://www.transight.io/",
          },
        ],
      },
    ],
  },
  {
    id: "costa",
    company: "주식회사 코스타",
    companyDescription:
      "공연 기획 및 운영 관리 솔루션 '공기'를 개발하는 스타트업. 공연장 운영에 필요한 전반적인 디지털 솔루션을 제공합니다.",
    period: "2025.02 ~ 2025.07",
    role: "Frontend Engineer",
    roleDescription:
      "공연 관리 솔루션 '공기'의 프론트엔드 개발을 담당했습니다. 공연 데이터 시각화, 좌석 배치 시스템, QR 인증 시스템 등 공연 운영의 핵심 기능을 기획 단계부터 참여하여 개발했습니다.",
    icon: "🎭",
    skills: ["TypeScript", "React", "Next.js", "Zustand"],
    projects: [
      {
        title: "공연 리포트 대시보드 기획 및 구현",
        short: "Report Dashboard",
        magnitude: 2,
        icon: <LayoutDashboard size={20} />,
        description:
          "기존에 Excel 파일로 수동 관리되던 공연 데이터를 웹 기반 대시보드로 전환하여, 운영진이 실시간으로 공연 현황을 파악하고 의사결정을 내릴 수 있도록 했습니다.",
        tasks: [
          {
            text: "Excel로 제공되던 공연 데이터를 인터랙티브 웹 대시보드로 구현",
            details: [
              "매출, 관객 수, 좌석 점유율 등 핵심 지표를 차트 및 그래프로 시각화",
              "기간별/공연별 필터링 및 비교 분석 기능 제공",
              "데이터 내보내기(CSV, PDF) 기능 구현",
            ],
          },
          {
            text: "UI/UX 설계 및 데이터 시각화를 통해 운영 효율 극대화",
            details: [
              "운영진의 실제 업무 플로우를 분석하여 최적의 정보 배치 설계",
              "복잡한 공연 데이터를 직관적으로 이해할 수 있는 시각화 컴포넌트 개발",
            ],
          },
        ],
      },
      {
        title: "공연장 좌석 배치도 생성 시스템 설계 및 개발",
        short: "Seat Map Editor",
        magnitude: 1,
        icon: <Armchair size={20} />,
        description:
          "공연장마다 상이한 좌석 구조를 유연하게 대응할 수 있도록, SVG 기반의 좌석 배치도 에디터를 설계하고 개발했습니다. 운영진이 직접 좌석을 배치하고 그룹핑할 수 있는 인터랙티브 도구입니다.",
        tasks: [
          {
            text: "SVG 기반 좌석 편집 기능 구현",
            details: [
              "드래그 앤 드롭으로 좌석을 자유롭게 배치할 수 있는 캔버스 에디터 개발",
              "좌석 번호 자동 생성, 행/열 일괄 배치 등 편의 기능 구현",
              "SVG 렌더링을 활용한 고해상도 좌석 배치도 출력 지원",
            ],
          },
          {
            text: "줌/드래그/좌석 그룹핑 등 복합 인터랙션 구현",
            details: [
              "핀치 줌, 마우스 휠 줌, 패닝 등 다양한 뷰포트 제어 구현",
              "다중 선택 및 구역별 좌석 그룹핑 기능 개발",
              "좌석 등급/가격별 색상 구분 및 범례 표시 구현",
            ],
          },
        ],
      },
      {
        title: "스마트 티켓 QR인증 시스템 개발",
        short: "QR Ticket",
        magnitude: 3,
        icon: <QrCode size={20} />,
        description:
          "공연 입장 시 종이 티켓 대신 QR코드를 활용한 디지털 인증 시스템을 개발하여, 입장 처리 속도를 개선하고 위조 티켓 문제를 해결했습니다.",
        tasks: [
          {
            text: "QR코드를 활용한 사용자 인증 및 입장 확인 시스템 구현",
            details: [
              "고유 QR코드 생성 및 모바일 티켓 발급 플로우 개발",
              "QR 스캔 기반 실시간 입장 처리 및 중복 사용 방지 로직 구현",
              "입장 현황 실시간 모니터링 대시보드 개발",
            ],
          },
        ],
      },
    ],
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const Career = () => {
  const sectionRef = useRef<HTMLElement>(null);
  // 화면 밖에서는 WebGL 별 배경을 내려 GPU 사용을 멈춘다
  const inView = useInView(sectionRef, { margin: "200px" });

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative w-full bg-space px-6 md:px-16 py-32 md:py-48"
    >
      {/* 배경 별: 첫 화면과 같은 은색 별을 은은하게, 위아래 가장자리는 흐리게 */}
      <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]">
        {inView && (
          <Galaxy
            hueShift={215}
            saturation={0.08}
            density={0.9}
            glowIntensity={0.25}
            twinkleIntensity={0.5}
            rotationSpeed={0.02}
            starSpeed={0.15}
            mouseRepulsion={false}
            mouseInteraction={false}
          />
        )}
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* 섹션 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
        >
          <p className="mb-8 font-mono text-xs tracking-[0.25em] text-white/40 uppercase">
            (02) Missions · 경력 기술서
          </p>
          <h2 className="font-display text-[13vw] md:text-[7.5vw] font-extrabold leading-[0.95] tracking-[-0.04em]">
            Mission{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em] text-white/55">
              log
            </span>
          </h2>
          <p className="mt-8 max-w-xl text-base md:text-lg text-white/50 break-keep">
            각 회사에서 어떤 문제를 해결했고, 어떤 가치를 만들었는지를
            기록합니다.
          </p>
        </motion.div>

        <PlanetExplorer experiences={EXPERIENCES} />
      </div>
    </section>
  );
};
