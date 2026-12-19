import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "AccioRole: Summon the right role",
  description:
    "One career profile, a tailored resume for every job. AccioRole is under construction.",
};

export const viewport: Viewport = {
  themeColor: "#0b0b14",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable}>
      {/* Browser extensions (e.g. Grammarly) add attributes to <body>. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
