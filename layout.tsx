import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import OfficeMap from "./OfficeMap";
import WhatsAppButton from "./WhatsAppButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Zeeshan Travel & Tourism | Expert Visa & Travel Consultancy",
  description: "Professional visa processing for Denmark, Portugal, Serbia, and more. Your trusted partner in Khulna for work permits and tourist visas.",
  icons: {
    icon: "/favicon.ico",
  },
  keywords: ["Visa Consultancy", "Work Permit", "Tourist Visa", "Zeeshan Travel", "Khulna Travel Agency"],
  openGraph: {
    title: "Zeeshan Travel & Tourism",
    description: "Expert Visa & Travel Consultancy Services",
    url: "https://zeeshantravel.com",
    siteName: "Zeeshan Travel",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-white text-slate-900`}>
        <Navbar />
        <main>{children}</main>
        <OfficeMap />
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}