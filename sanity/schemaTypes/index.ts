import type { SchemaTypeDefinition } from "sanity";

import { imageWithAlt } from "./objects/imageWithAlt";
import { link } from "./objects/link";
import { seo } from "./objects/seo";
import { socialLink } from "./objects/socialLink";
import { category } from "./documents/category";
import { siteSettings } from "./documents/siteSettings";
import { theme } from "./documents/theme";
import { hero } from "./documents/hero";
import { about } from "./documents/about";
import { faq } from "./documents/faq";
import { sectionCopy } from "./documents/sectionCopy";
import { education } from "./documents/education";
import { experience } from "./documents/experience";
import { project } from "./documents/project";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    siteSettings,
    hero,
    about,
    faq,
    sectionCopy,
    education,
    experience,
    category,
    project,
    imageWithAlt,
    link,
    socialLink,
    seo,
    theme,
  ],
};
