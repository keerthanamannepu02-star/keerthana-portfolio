import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Keerthana Reddy — Software Developer & AI Builder",
  description:
    "Portfolio of Keerthana Reddy — Junior Developer Consultant, Web Developer, AI Enthusiast, and Fitness Creator.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${jakarta.variable} ${sora.variable} font-sans bg-[#F9F7F4] text-[#1A1816] antialiased selection:bg-[#E7DFF0] selection:text-[#3B234A]`}
      >
        {children}
      </body>
    </html>
  );
}