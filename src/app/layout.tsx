import type { Metadata } from "next";
import { Pixelify_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pixel",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "monojit lahiri · developer & builder",
  description:
    "Interactive alpine valley portfolio of Monojit Lahiri — web apps, creative interfaces, and thoughtful software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pixelify.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#faf7ec] text-[#171e26] font-sans overflow-x-hidden selection:bg-[#9dc22d]/40 selection:text-[#171e26]">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
