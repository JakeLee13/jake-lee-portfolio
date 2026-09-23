import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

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
  themeColor: "#FAFAFA",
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
        <div className="min-h-dvh">
          <SiteHeader />
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
