import type { SchemaTypeDefinition } from "sanity";

import { imageWithAlt } from "./objects/imageWithAlt";
import { link } from "./objects/link";
import { seo } from "./objects/seo";
import { socialLink } from "./objects/socialLink";
import { category } from "./documents/category";
import { siteSettings } from "./documents/siteSettings";
import { theme } from "./documents/theme";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [siteSettings, category, imageWithAlt, link, socialLink, seo, theme],
};
