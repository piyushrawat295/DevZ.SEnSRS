import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "DevZ.SEnSRS | Digital Product Studio",
  description: "Build digital products 3x faster. We design, build, and scale modern web applications with speed and precision.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="retro">
      <body
        className={`${outfit.variable}  antialiased bg-base-200 text-base-content`}
      >
        {children}
      </body>
    </html>
  );
}
