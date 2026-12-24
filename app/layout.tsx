import "./globals.css";
import { Instrument_Sans, Spline_Sans_Mono } from "next/font/google";

const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const spline = Spline_Sans_Mono({ subsets: ["latin"], variable: "--font-spline" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrument.variable} ${spline.variable}`}>
      <body>{children}</body>
    </html>
  );
}