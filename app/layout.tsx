import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import GrainVeil from "@/components/blog/GrainVeil";

export const metadata: Metadata = {
  title: "Jacob Lee",
  description: "Software Engineer and Data Scientist",
  openGraph: {
    title: "Jacob Lee",
    description: "Software Engineer and Data Scientist",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FDFDFC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="font-sans">
        <div className="min-h-dvh">{children}</div>
        <GrainVeil />
      </body>
    </html>
  );
}
