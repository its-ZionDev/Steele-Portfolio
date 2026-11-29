import { Exo } from "next/font/google";

/** The only font of the site. `variable` must match FONT_VARIABLE in styles/tokens.ts: next/font needs it written out as a plain string. */
export const exo = Exo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-exo",
});
