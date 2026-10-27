"use client";

/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `\app\studio\[[...tool]]\page.tsx` route
 */

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { isSingleton } from "./sanity/singletons";

// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schema } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";
import { themeActions } from "./sanity/actions/themeActions";
import { presentationTool } from "sanity/presentation";
import { resolve } from "./sanity/presentation/resolve";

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
      if (!isSingleton(schemaType)) return input;
      // singletons can be edited and published, but not duplicated, deleted or unpublished
      const base = input.filter(
        ({ action }) => action === "publish" || action === "discardChanges" || action === "restore",
      );
      return schemaType === "theme" ? [...base, ...themeActions] : base;
    },
  },
});
