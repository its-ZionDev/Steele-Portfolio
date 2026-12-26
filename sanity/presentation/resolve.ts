import { defineLocations, type PresentationPluginOptions } from "sanity/presentation";

/** Maps documents to the pages that show them. Later phases add one entry per document type. */
export const resolve: PresentationPluginOptions["resolve"] = {
  locations: {
    siteSettings: defineLocations({
      message: "Shown on every page",
      locations: [{ title: "Home page", href: "/" }],
    }),
    theme: defineLocations({
      message: "The colors apply to every page",
      locations: [{ title: "Home page", href: "/" }],
    }),
    project: defineLocations({
      message: "Shown in Works on the home page",
      locations: [{ title: "Home page", href: "/" }],
    }),
    hero: defineLocations({
      message: "Shown at the top of the home page",
      locations: [{ title: "Home page", href: "/" }],
    }),
  },
};
