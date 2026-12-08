import type { Metadata } from "next";
import { Syne, Gowun_Batang, IBM_Plex_Sans_KR, Instrument_Serif, Geist_Mono } from "next/font/google";
import "@shared/style/globals.css";

// 영문 디스플레이: 넓고 굵은 개성 있는 그로테스크
const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// 한글 디스플레이: 명조
const gowunBatang = Gowun_Batang({
  variable: "--font-gowun-batang",
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

// 한글 본문
const plexSansKr = IBM_Plex_Sans_KR({
  variable: "--font-plex-kr",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  preload: false,
});

// 강조용 세리프 이탤릭
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gyeonghoo Song — Software Engineer",
  description: "송경후 포트폴리오 · Frontend · Backend · LLM",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${syne.variable} ${gowunBatang.variable} ${plexSansKr.variable} ${instrumentSerif.variable} ${geistMono.variable} bg-space text-white antialiased`}
      >
        {children}
        {/* 필름 그레인 오버레이 */}
        <div className="grain pointer-events-none fixed inset-0 z-[60] opacity-[0.06]" />
      </body>
    </html>
  );
}
