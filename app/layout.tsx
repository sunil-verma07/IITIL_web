import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "IITIL — Transform Your Business with AI Automation",
  description:
    "Stop wasting 40+ hours weekly on manual tasks. Join 500+ companies achieving 3.7x ROI with our proven AI automation systems.",
  keywords: ["AI automation", "business transformation", "workflow automation", "AI solutions"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={roboto.variable}>
      <body className="font-[family-name:var(--font-roboto)] antialiased">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
