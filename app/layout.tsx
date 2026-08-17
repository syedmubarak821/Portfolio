import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Syed Mubarak Shah | Automotive Software Engineer",
  description: "Portfolio of Syed Mubarak Shah — software engineer focused on automotive software, real-time systems, data quality, ADAS and autonomous-driving tooling.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
