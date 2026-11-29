import { at, defineMigration, unset } from "sanity/migrate";

export default defineMigration({
  title: "Remove the old availability fields",
  documentTypes: ["siteSettings"],
  migrate: {
    document(doc) {
      // Safety: only remove the old values where the new ones exist, so nothing is lost.
      if (doc.availabilityStatus === undefined || doc.bookedText === undefined) return [];

      const patches = [];
      if (doc.isAvailable !== undefined) patches.push(at("isAvailable", unset()));
      if (doc.unavailableText !== undefined) patches.push(at("unavailableText", unset()));
      return patches;
    },
  },
});
