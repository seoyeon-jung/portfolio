import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "정서연 | Backend Developer Portfolio",
  description:
    "Java/Spring, NestJS, React 경험을 가진 백엔드/풀스택 개발자 정서연의 포트폴리오입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <Header />
          <main className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
