import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Siraj Jewellers | Timeless Elegance. Crafted in Gold.",
  description:
    "Siraj Jewellers — Timeless Elegance. Crafted in Gold. Premium gold, bridal & silver jewellery in Hyderabad.",
  openGraph: {
    title: "Siraj Jewellers | Timeless Elegance. Crafted in Gold.",
    description:
      "Exquisite gold, bridal & silver collections. BIS hallmarked gold, custom bridal designs, Hyderabad.",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  );
}
