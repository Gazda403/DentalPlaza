import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dental Plaza | Centar za Savremenu i Estetsku Stomatologiju",
  description:
    "Dental Plaza – centar za savremenu i estetsku stomatologiju u Beogradu. Tim od 17 stalno zaposlenih stomatologa. Premium italijanski implanti od 390€.",
  keywords:
    "stomatolog Beograd, estetska stomatologija, implanti, Dental Plaza, zubni lekar",
  openGraph: {
    title: "Dental Plaza | Ne stidi se. Pokaži zube.",
    description:
      "Premium stomatološki centar u Beogradu. Implanti, estetika, ortodoncija. Zakažite pregled danas.",
    type: "website",
    locale: "sr_RS",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
