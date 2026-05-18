import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Max - SaaS Landing Page",
  description: "Pixel-focused rebuild of the Trendy SaaS landing page.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
