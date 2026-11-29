import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nayeon Kim — Security Solution Engineer",
  description:
    "Security Solution Engineer at MegazoneCloud working on CrowdStrike Falcon, from PoC to deployment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Pretendard: 토스·애플 느낌의 산세리프 */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
