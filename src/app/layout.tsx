import type { Metadata } from "next";
import { Cormorant_Garamond, Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Nabhavilas, Ujjain | Abode of the Heavens — Royal Heritage Palace & Resort",
  description:
    "Experience Taj-inspired royal heritage hospitality at The Nabhavilas, Ujjain. Opulent suites, private pool villas, fine royal dining, 24x7 in-suite service, and grand Darbar wedding banquets moments from Shri Mahakaleshwar Jyotirlinga.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cinzel.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen bg-ivory text-espresso selection:bg-gold/20">
        {children}
      </body>
    </html>
  );
}
