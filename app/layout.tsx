import type { Metadata } from "next";

import { sanityFetch } from "@/sanity/lib/fetch";
import { themeQuery } from "@/sanity/lib/queries";
import { buildThemeCss } from "@/sanity/lib/themeCss";

import { exo } from "../styles/fonts";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Steele",
  description: "Portfolio of Steele, a multimedia editor.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const theme = await sanityFetch({ query: themeQuery, tags: ["theme"] });

  return (
    <html lang="en" className={exo.variable}>
      <body>
        {/* Palette from Sanity, rendered on the server before any content, so there is no flash */}
        <style id="theme" dangerouslySetInnerHTML={{ __html: buildThemeCss(theme) }} />
        {children}
      </body>
    </html>
  );
}
