import type { Metadata } from "next";
import { exo } from "../styles/fonts";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Steele",
  description: "Portfolio of Steele, a multimedia editor.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={exo.variable}>
      <body>{children}</body>
    </html>
  );
}
