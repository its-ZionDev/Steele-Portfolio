/** Document types that exist exactly once. Each has a fixed document ID equal to its type name. */
const SINGLETON_TYPES = ["siteSettings", "theme", "hero", "about", "faq", "sectionCopy"] as const;

export const isSingleton = (type: string) => (SINGLETON_TYPES as readonly string[]).includes(type);
