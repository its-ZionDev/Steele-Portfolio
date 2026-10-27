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

// Refresh pages once a day, so values that depend on the date (the age and the copyright year) roll over without a publish.
export const revalidate = 86400;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // stega is off: the colors go into CSS, where invisible edit markers would break them
  const theme = await sanityFetch({ query: themeQuery, tags: ["theme"], stega: false });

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
