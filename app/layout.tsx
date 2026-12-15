import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AccioRole",
  description: "This site is under construction.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
