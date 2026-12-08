import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import ThemeProvider from "@/components/ThemeProvider";

// 폰트 파일을 직접 호스팅: 외부 요청 없이 빌드 시 최적화·preload 된다
const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

export const metadata: Metadata = {
  title: "정서연 | Software Developer Portfolio",
  description:
    "Java/Spring, NestJS, React 경험을 가진 소프트웨어 개발자 정서연의 포트폴리오입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning className={pretendard.variable}>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <Header />
          <main className="mx-auto w-full max-w-3xl px-6 pb-24 pt-12 md:pt-20">
            {children}
          </main>
          <footer className="mx-auto w-full max-w-3xl border-t border-[var(--border)] px-6 py-8 text-xs text-[var(--subtle)]">
            © {new Date().getFullYear()} Seoyeon Jung
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
