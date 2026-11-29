import { at, defineMigration, set } from "sanity/migrate";

export default defineMigration({
  title: "Availability status: three states",
  documentTypes: ["siteSettings"],
  migrate: {
    document(doc) {
      const patches = [];

      if (doc.availabilityStatus === undefined) {
        patches.push(
          at("availabilityStatus", set(doc.isAvailable === false ? "booked" : "available")),
        );
      }
      if (doc.bookedText === undefined && typeof doc.unavailableText === "string") {
        patches.push(at("bookedText", set(doc.unavailableText)));
      }
      if (doc.busyText === undefined) {
        patches.push(at("busyText", set("Working on a project")));
      }

      return patches;
    },
  },
});
