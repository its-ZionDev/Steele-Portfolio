import { at, defineMigration, unset } from "sanity/migrate";

export default defineMigration({
  title: "Remove the old hero intro and highlight fields",
  documentTypes: ["hero"],

  migrate: {
    document(doc) {
      // Only clear the old fields once the rich version exists, so no text is ever lost
      if (!doc.introRich) return;
      return [at("intro", unset()), at("highlight", unset())];
    },
  },
});
