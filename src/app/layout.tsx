import type { Metadata } from "next";
import { Stack_Sans_Headline } from "next/font/google";
import "./styles.css";

import { SmoothScroll } from "@/components/smooth-scroll";

const stackHeadline = Stack_Sans_Headline({
  variable: "--font-stack-headline",
  subsets: ["latin"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Nolli — AI architectural rendering",
  description:
    "Turn sketches, plans, and site photos into presentation-ready architectural renders.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${stackHeadline.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
