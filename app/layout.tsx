import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Joel Shulman | AVP, Senior Engineering Technical Lead",
  description:
    "Portfolio of Joel Shulman — Over 40 years in IT, specializing in Identity and Access Management (IAM) and Cybersecurity for Fortune 500 enterprises.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b192e] text-[#fde047] font-sans selection:bg-[#fde047]/30 selection:text-[#fef9c3]">
        {children}
      </body>
    </html>
  );
}
