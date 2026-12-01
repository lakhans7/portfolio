import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

const title = "Lakhan Singh — Full-stack, backend & mobile engineer";
const description =
  "Full-stack apps, Android and iOS apps, custom web services, e-commerce and learning platforms — with live demos, source code and case studies.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Lakhan Singh" }],
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${space.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
