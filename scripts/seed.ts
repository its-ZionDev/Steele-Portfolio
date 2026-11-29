import { createClient, type IdentifiedSanityDocumentStub } from "@sanity/client";
import { LexoRank } from "lexorank";

import { DEFAULT_PALETTE, STARTER_PRESETS } from "../sanity/lib/palette";
import { tokens } from "../styles/tokens";
import { plainPng } from "./plain-image";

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

/** One paragraph of rich text for the intro. A span with marks is highlighted (highlightGold, highlightTeal or highlightCoral). */
const introBlocks = (spans: { text: string; marks?: string[] }[]) => [
  {
    _key: "intro",
    _type: "block",
    style: "normal",
    markDefs: [],
    children: spans.map((span, i) => ({
      _key: `span-${i}`,
      _type: "span",
      text: span.text,
      marks: span.marks ?? [],
    })),
  },
];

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
    availabilityStatus: "available",
    availableText: "Open for new projects",
    busyText: "Working on a project",
    bookedText: "Fully booked",
    contactEmail: "hello@example.com",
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

  // Hero: seeded after the categories, because the role tags reference them
  const categoryRef = (slug: string) => ({
    _type: "reference" as const,
    _ref: `category-${slug}`,
  });

  // Placeholder photo for the hero frame, a plain 15:16 image in a palette color.
  // Steele replaces it in Studio. Sanity de-duplicates identical uploads, so running
  // the seed again does not pile up copies.
  const placeholder = await client.assets.upload(
    "image",
    plainPng(600, 640, tokens.color["text-muted"]),
    { filename: "hero-placeholder.png", contentType: "image/png" },
  );
  const heroMedia = {
    _type: "imageWithAlt" as const,
    image: {
      _type: "image" as const,
      asset: { _type: "reference" as const, _ref: placeholder._id },
    },
    decorative: false,
    alt: "Placeholder for the hero photo",
  };

  // Keep a photo that has already been uploaded, so --reset and --test-content never throw it away
  const existing = await client.fetch<{ heroMedia?: typeof heroMedia } | null>(
    `*[_id == "hero"][0]{ heroMedia }`,
  );
  const currentMedia = existing?.heroMedia ?? heroMedia;

  // Placeholder tickets for the card under the hero panel (Phase 1C). Reuses the placeholder photo.
  const ticketMedia = { ...heroMedia, alt: "Placeholder for the ticket picture" };
  const ticketBody =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas at dui ut neque malesuada mattis. Phasellus volutpat cursus tellus vel tempor.";
  const tickets = [
    {
      _key: "ticket-1",
      _type: "ticket",
      heading: "Kickoff & Coffee Chats",
      body: ticketBody,
      media: ticketMedia,
    },
    {
      _key: "ticket-2",
      _type: "ticket",
      heading: "Planning the Edit",
      body: ticketBody,
      media: ticketMedia,
    },
    {
      _key: "ticket-3",
      _type: "ticket",
      heading: "Making and Mixing",
      body: ticketBody,
      media: ticketMedia,
    },
    {
      _key: "ticket-4",
      _type: "ticket",
      heading: "Review and Delivery",
      body: ticketBody,
      media: ticketMedia,
    },
  ];

  // The transcript panel next to the monitor (Phase 1B)
  const transcript = {
    speakerName: "Austen Steele",
    statement: "I like projects with a clear point of view.",
    replyTime: "[Reply time]",
    turnaround: "[Turnaround]",
    tools: "[Software]",
  };

  const hero = {
    _id: "hero",
    _type: "hero",
    greeting: "Hey I'm",
    roleLine: "Multimedia Editor",
    introRich: introBlocks([
      { text: "My name is Austen Steele. I am a 23-year-old " },
      { text: "multimedia editor", marks: ["highlightGold"] },
      { text: " with experience in various forms of written and visual media." },
    ]),
    roleTags: [
      { _key: "tag-composer", _type: "roleTag", label: "Composer", category: categoryRef("music") },
      { _key: "tag-editor", _type: "roleTag", label: "Editor", category: categoryRef("video") },
      { _key: "tag-writer", _type: "roleTag", label: "Writer", category: categoryRef("novel") },
      { _key: "tag-voice", _type: "roleTag", label: "Voice Actor", category: categoryRef("voice") },
    ],
    heroMedia: currentMedia,
    tickets,
    ...transcript,
  };

  if (reset) {
    await client.createOrReplace(hero);
    console.log("  reset   hero");
  } else {
    await client.createIfNotExists(hero);
    console.log("  ensured hero");
  }

  // createIfNotExists never changes a document that already exists, so an existing hero
  // without a photo or transcript fields gets them here. Fields already filled in are kept.
  await client
    .patch("hero")
    .setIfMissing({ heroMedia, tickets, ...transcript })
    .commit();
  console.log("  ensured hero photo and transcript fields");

  if (testContent) {
    // Every text field filled to its limit (see the schema document)
    await client.createOrReplace({
      ...siteSettings,
      siteName: longText(40),
      tagline: longText(60),
      busyText: longText(40),
      bookedText: longText(40),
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

    const testIntro = longText(125);
    await client.createOrReplace({
      ...hero,
      greeting: longText(20),
      roleLine: longText(40),
      introRich: introBlocks([
        { text: testIntro.slice(0, 40) },
        { text: testIntro.slice(40, 66), marks: ["highlightGold"] },
        { text: testIntro.slice(66, 92), marks: ["highlightTeal"] },
        { text: testIntro.slice(92), marks: ["highlightCoral"] },
      ]),
      speakerName: longText(20),
      statement: longText(45),
      thirdLine: longText(45),
      replyTime: longText(14),
      turnaround: longText(14),
      tools: longText(14),
      roleTags: hero.roleTags.map((tag) => ({ ...tag, label: longText(20) })),
      heroMedia: { ...currentMedia, alt: longText(150) },
      tickets: tickets.map((ticket) => ({
        ...ticket,
        heading: longText(60),
        body: longText(150),
        media: { ...ticketMedia, alt: longText(150) },
      })),
    });
    console.log("  filled  hero to its limits");
  }

  console.log("Done.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
