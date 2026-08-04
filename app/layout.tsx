import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Lee Seong Jae -- Data & AI Portfolio",
  description: "데이터 분석, 머신러닝, 도시 모빌리티 연구를 담은 이성재의 포트폴리오입니다.",
  openGraph: {
    title: "Lee Seong Jae -- Data & AI Portfolio",
    description: "데이터 분석, 머신러닝, 도시 모빌리티 연구 포트폴리오",
    images: [{ url: "/og-v2.png", width: 1536, height: 1024, alt: "이성재 데이터·AI 포트폴리오" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lee Seong Jae -- Data & AI Portfolio",
    description: "데이터 분석, 머신러닝, 도시 모빌리티 연구 포트폴리오",
    images: ["/og-v2.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
