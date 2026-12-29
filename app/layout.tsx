import type { Metadata } from "next";
import { Fira_Code, Antic } from "next/font/google";
import "./globals.css";

const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-fira-code",
});

const antic = Antic({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-antic",
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Internship Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${firaCode.variable} ${antic.variable}`}>
      <body>{children}</body>
    </html>
  );
}