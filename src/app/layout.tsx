import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import StructuredData from "@/components/shared/StructuredData";

const inter = Inter({
  variable: "--font-geist-sans", // Keeping the variable name same for globals.css compatibility
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Movement Lab | Shivpuri's First Robotic Physiotherapy Clinic",
  description: "Helping patients recover from pain, injuries, and post-surgical conditions using evidence-based physiotherapy and advanced robotic rehabilitation.",
  keywords: "Physiotherapy Clinic in Shivpuri, Physiotherapist in Karera, Robotic Physiotherapy in Madhya Pradesh, Back Pain Treatment in Shivpuri, Knee Pain Physiotherapy, Neck Pain Specialist, Physiotherapy Near Me, Post Surgical Rehabilitation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <StructuredData />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
