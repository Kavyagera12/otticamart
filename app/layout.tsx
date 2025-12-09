import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google"; // Import premium fonts
import "./globals.css";

// Configure Outfit (Sans-serif for UI/Body)
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

// Configure Playfair Display (Serif for Headings/Accents)
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OtticaMart - Coming Soon",
  description: "Something extraordinary is coming soon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${playfair.variable} antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
