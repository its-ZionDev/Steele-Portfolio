import { createClient, type IdentifiedSanityDocumentStub } from "@sanity/client";
import { LexoRank } from "lexorank";

import { DEFAULT_PALETTE, STARTER_PRESETS } from "../sanity/lib/palette";

/**
 * Seeds the documents Studio needs on day one.
 *   npm run seed -- --dataset staging            creates what is missing, never overwrites
 *   npm run seed -- --dataset staging --reset    also restores Site settings and Theme to defaults
 * The project and dataset come from the command line, so a mistake cannot hit production silently.
 */

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args[i + 1];
};

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = flag("--dataset");
const reset = args.includes("--reset");
const testContent = args.includes("--test-content");

/** Wide-looking text of exactly n characters, for testing the longest allowed content. */
const longText = (n: number) =>
  "Wide Mmm Www "
    .repeat(Math.ceil(n / 13))
    .slice(0, n)
    .trim()
    .padEnd(n, "W");
const token = process.env.SANITY_API_WRITE_TOKEN;

async function main() {
  process.loadEnvFile(".env.local");
  const id = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? projectId;
  const writeToken = process.env.SANITY_API_WRITE_TOKEN ?? token;

  if (!id) throw new Error("NEXT_PUBLIC_SANITY_PROJECT_ID is missing from .env.local.");
  if (!writeToken) throw new Error("SANITY_API_WRITE_TOKEN is missing from .env.local.");
  if (!dataset) throw new Error("Pass --dataset staging or --dataset production.");
  if (testContent && dataset !== "staging") {
    throw new Error("--test-content only runs on the staging dataset.");
  }

  const client = createClient({
    projectId: id,
    dataset,
    apiVersion: "2026-10-26",
    token: writeToken,
    useCdn: false,
  });

  console.log(`Seeding project ${id}, dataset "${dataset}"${reset ? " (RESET)" : ""}.`);

  const siteSettings = {
    _id: "siteSettings",
    _type: "siteSettings",
    siteName: "Steele",
    tagline: "",
    isAvailable: true,
    availableText: "Open for new projects",
    unavailableText: "Fully booked",
    contactEmail: "hello@example.com", // placeholder: the real address goes in at launch
    socialLinks: [],
    copyrightLine: "Steele · All rights reserved.",
  };

  const theme = {
    _id: "theme",
    _type: "theme",
    ...DEFAULT_PALETTE,
    presets: STARTER_PRESETS.map((preset) => ({ ...preset, _type: "palettePreset" })),
  };

  const singletons: IdentifiedSanityDocumentStub[] = [siteSettings, theme];

  for (const doc of singletons) {
    if (reset) {
      await client.createOrReplace(doc);
      console.log(`  reset   ${doc._id}`);
    } else {
      await client.createIfNotExists(doc);
      console.log(`  ensured ${doc._id}`);
    }
  }

  // Categories: fixed IDs so the seed can run again safely. Rank keeps the order draggable in Studio.
  const categories = [
    { slug: "music", title: "Music", icon: "music" },
    { slug: "voice", title: "Voice", icon: "microphone" },
    { slug: "novel", title: "Novel", icon: "book" },
    { slug: "3d", title: "3D", icon: "cube" },
    { slug: "video", title: "Video", icon: "video" },
    { slug: "render", title: "Render", icon: "image" },
  ];

  let rank = LexoRank.min();
  for (const category of categories) {
    rank = rank.genNext().genNext();
    await client.createIfNotExists({
      _id: `category-${category.slug}`,
      _type: "category",
      title: category.title,
      slug: { _type: "slug", current: category.slug },
      icon: category.icon,
      orderRank: rank.toString(),
    });
    console.log(`  ensured category-${category.slug}`);
  }

  if (testContent) {
    // Every text field filled to its limit (see the schema document)
    await client.createOrReplace({
      ...siteSettings,
      siteName: longText(40),
      tagline: longText(60),
      availableText: longText(40),
      unavailableText: longText(40),
      copyrightLine: longText(80),
    });
    console.log("  filled  siteSettings to its limits");

    // Two extra categories with the longest titles and stamp labels bring the total to the cap of 8
    for (const n of [1, 2]) {
      rank = rank.genNext().genNext();
      await client.createOrReplace({
        _id: `category-test-${n}`,
        _type: "category",
        title: longText(20),
        slug: { _type: "slug", current: `test-${n}` },
        icon: "star",
        stampLabel: longText(12),
        orderRank: rank.toString(),
      });
      console.log(`  filled  category-test-${n}`);
    }
  }

  console.log("Done.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
