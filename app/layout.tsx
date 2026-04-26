import type { Metadata } from "next";
import { Stack_Sans_Text } from "next/font/google";
import "./globals.css";

const stackSansText = Stack_Sans_Text({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-stack-sans-text",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CheapCare - Jasa Service Komputer dan Laptop Murah di Depok",
  description: "Created by Fthzx20",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${stackSansText.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
