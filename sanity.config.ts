"use client";

/**
 * The configuration for the Sanity Studio mounted at /studio (app/studio/[[...tool]]/page.tsx).
 */

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";

import { guardCategoryDelete } from "./sanity/actions/guardCategoryDelete";
import { keepOldSlug } from "./sanity/actions/keepOldSlug";
import { themeActions } from "./sanity/actions/themeActions";
// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import { apiVersion, dataset, projectId } from "./sanity/env";
import { resolve } from "./sanity/presentation/resolve";
import { schema } from "./sanity/schemaTypes";
import { isSingleton } from "./sanity/singletons";
import { structure } from "./sanity/structure";

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  // Add and edit the content schema in the './sanity/schemaTypes' folder
  schema: {
    ...schema,
    // singletons cannot be created from the "+ Create" menu
    templates: (templates) => templates.filter(({ schemaType }) => !isSingleton(schemaType)),
  },
  plugins: [
    structureTool({ structure }),
    presentationTool({
      resolve,
      previewUrl: { previewMode: { enable: "/api/draft-mode/enable" } },
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  document: {
    // hide singletons from the global Create menu
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === "global"
        ? prev.filter((option) => !isSingleton(option.templateId))
        : prev,
    // singletons can be edited and published, but not duplicated, deleted or unpublished
    actions: (input, { schemaType }) => {
      if (schemaType === "project") {
        return input.map((item) => (item.action === "publish" ? keepOldSlug(item) : item));
      }
      if (schemaType === "category") {
        return input.map((item) => (item.action === "delete" ? guardCategoryDelete(item) : item));
      }
      if (!isSingleton(schemaType)) return input;
      const base = input.filter(
        ({ action }) => action === "publish" || action === "discardChanges" || action === "restore",
      );
      return schemaType === "theme" ? [...base, ...themeActions] : base;
    },
  },
});
