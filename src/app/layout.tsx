import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import "./globals.css";

const serif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Lakhan Singh — Systems, products, and the decisions behind them",
  description:
    "A portfolio of AI products, distributed systems, native apps, and learning tools, with long-form case studies of the decisions behind each build.",
  authors: [{ name: "Lakhan Singh" }],
  openGraph: {
    title: "Lakhan Singh — Systems, products, and the decisions behind them",
    description:
      "A portfolio of AI products, distributed systems, native apps, and learning tools, with long-form case studies of the decisions behind each build.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={serif.variable}>
      <body>{children}</body>
    </html>
  );
}
