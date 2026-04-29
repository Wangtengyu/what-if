import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "What If | 如果当初，会怎样",
  description: "人生是一场选择，你只能走一条路。探索另一条路的可能性。",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-[var(--color-bg)]">
        {children}
      </body>
    </html>
  );
}
