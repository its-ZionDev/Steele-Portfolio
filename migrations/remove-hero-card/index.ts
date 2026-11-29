import { at, defineMigration, unset } from "sanity/migrate";

export default defineMigration({
  title: "Remove the old hero card text fields",
  documentTypes: ["hero"],
  migrate: {
    document(doc) {
      // The old card held only placeholder text, so there is nothing to copy to the new field.
      if (doc.heroCard === undefined) return [];
      return [at("heroCard", unset())];
    },
  },
});
