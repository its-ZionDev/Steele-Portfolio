import { createClient, type IdentifiedSanityDocumentStub } from "@sanity/client";
import { LexoRank } from "lexorank";

import { DEFAULT_PALETTE, STARTER_PRESETS } from "../sanity/lib/palette";
import { tokens } from "../styles/tokens";
import { plainPng } from "./plain-image";

/**
 * Seeds the documents Studio needs on day one.
 *   npm run seed -- --dataset staging                  creates what is missing, never overwrites
 *   npm run seed -- --dataset staging --reset          replaces every seeded document with its placeholder content (staging only)
 *   npm run seed -- --dataset staging --test-content   fills fields to their limits (staging only)
 * The project and dataset come from the command line, so a mistake cannot hit production silently.
 */

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args[i + 1];
};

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

/** One paragraph of rich text. A span with marks is highlighted (highlightGold, highlightTeal or highlightCoral). */
const richBlocks = (spans: { text: string; marks?: string[] }[], key = "intro") => [
  {
    _key: key,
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
  const id = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const writeToken = process.env.SANITY_API_WRITE_TOKEN;

  if (!id) throw new Error("NEXT_PUBLIC_SANITY_PROJECT_ID is missing from .env.local.");
  if (!writeToken) throw new Error("SANITY_API_WRITE_TOKEN is missing from .env.local.");
  if (!dataset) throw new Error("Pass --dataset staging or --dataset production.");
  if (reset && dataset === "production") {
    throw new Error("--reset never runs on production. Edit the documents in Studio instead.");
  }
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

  const sectionCopy = {
    _id: "sectionCopy",
    _type: "sectionCopy",
    aboutLabel: "About",
    educationHeading: "Education",
    experienceHeading: "Experience",
    faqLabel: "FAQ",
    faqHeading: "You Ask,",
    faqHeadingAccent: "I Answer",
    faqListLabel: "Suggested questions",
    faqPrompt: "Pick one of the most frequently asked questions",
    worksHeading: "Works",
    worksMadeWithLabel: "Made with",
    worksReadMoreLabel: "Read more",
    worksComingSoon: "Projects coming soon",
  };

  const singletons: IdentifiedSanityDocumentStub[] = [siteSettings, theme, sectionCopy];

  for (const doc of singletons) {
    if (reset) {
      await client.createOrReplace(doc);
      console.log(`  reset   ${doc._id}`);
    } else {
      await client.createIfNotExists(doc);
      console.log(`  ensured ${doc._id}`);
    }
  }

  // Existing documents keep their fields, so headings added later are filled in here
  await client
    .patch("sectionCopy")
    .setIfMissing({
      educationHeading: sectionCopy.educationHeading,
      experienceHeading: sectionCopy.experienceHeading,
      faqLabel: sectionCopy.faqLabel,
      faqHeading: sectionCopy.faqHeading,
      faqListLabel: sectionCopy.faqListLabel,
      faqPrompt: sectionCopy.faqPrompt,
      worksHeading: sectionCopy.worksHeading,
      worksMadeWithLabel: sectionCopy.worksMadeWithLabel,
      worksReadMoreLabel: sectionCopy.worksReadMoreLabel,
      worksComingSoon: sectionCopy.worksComingSoon,
    })
    .commit();
  console.log("  ensured section copy headings");

  // Categories: fixed IDs so the seed can run again safely. Rank keeps the order draggable in Studio.
  const categories = [
    { slug: "music", color: "coral", title: "Music", icon: "music" },
    { slug: "voice", color: "grey", title: "Voice", icon: "microphone" },
    { slug: "novel", color: "gold", title: "Novel", icon: "book" },
    { slug: "3d", color: "teal", title: "3D", icon: "cube" },
    { slug: "video", color: "grey", title: "Video", icon: "video" },
    { slug: "render", color: "grey", title: "Render", icon: "image" },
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
      color: category.color,
      orderRank: rank.toString(),
    });
    // Categories seeded before the color field existed get it here
    await client
      .patch(`category-${category.slug}`)
      .setIfMissing({ color: category.color })
      .commit();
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
    introRich: richBlocks([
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

  // About (Phase 2)
  const about = {
    _id: "about",
    _type: "about",
    headingRich: richBlocks(
      [{ text: "More " }, { text: "About Me...", marks: ["highlightCoral"] }],
      "about-heading",
    ),
    photo: { ...currentMedia, alt: "Placeholder for the About photo" },
    body: [
      ...richBlocks(
        [
          {
            text: "My name is Austen Steele. I am a 23-year-old multimedia editor with experience in various forms of written and visual media. My portfolio spans a diverse range of projects, from promotional materials such as lyric and music videos to 3D environmental designs, product renders, and animations.",
          },
        ],
        "about-1",
      ),
      ...richBlocks(
        [
          {
            text: "I enjoy playing the piano, writing stories, and learning new things. You would catch me dead before catching me doing something that isn't creative!",
          },
        ],
        "about-2",
      ),
    ],
    role: "Multimedia Editor",
    showAge: true,
    offHours: "Piano and Stories",
    skillChips: [
      {
        _key: "chip-editor",
        _type: "skillChip",
        label: "Multimedia Editor",
        description: "Cutting and polishing video, from lyric videos to promos.",
        category: categoryRef("video"),
      },
      {
        _key: "chip-voice",
        _type: "skillChip",
        label: "Voice & Music Content",
        description: "Voice acting, podcast mixes and original music.",
        category: categoryRef("voice"),
      },
      {
        _key: "chip-3d",
        _type: "skillChip",
        label: "3D Designs",
        description: "Environments and scenes built and lit in 3D.",
        category: categoryRef("3d"),
      },
      {
        _key: "chip-render",
        _type: "skillChip",
        label: "Product Rendering",
        description: "Clean product renders and short animations.",
        category: categoryRef("render"),
      },
    ],
  };

  if (reset) {
    await client.createOrReplace(about);
    console.log("  reset   about");
  } else {
    await client.createIfNotExists(about);
    console.log("  ensured about");
  }

  // Education and experience (Phase 3): placeholder entries from the design
  const lorem =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Loget ipsum mangor te";
  const educationEntries = [
    {
      _id: "education-bachelor",
      _type: "education",
      title: "Bachelor in Electronic Media",
      subtitle: "Minor in Business Administration",
      startYear: 2022,
      endYear: 2025,
      description: lorem,
    },
    {
      _id: "education-high-school",
      _type: "education",
      title: "High School Graduation",
      subtitle: "Lorem ipsum donet...",
      startYear: 2018,
      endYear: 2022,
      description: lorem,
    },
  ];
  const experienceEntries = [
    {
      _id: "experience-sbc",
      _type: "experience",
      organization: "SBC at Texas State University",
      role: "Communications Director",
      startYear: 2024,
      endYear: 2025,
      description: lorem,
    },
    {
      _id: "experience-studio",
      _type: "experience",
      organization: "In the Studio with Thomas",
      role: "Camera Operator",
      startYear: 2024,
      endYear: 2025,
      description: lorem,
    },
  ];

  const backgroundEntries: IdentifiedSanityDocumentStub[] = [
    ...educationEntries,
    ...experienceEntries,
  ];

  for (const entry of backgroundEntries) {
    if (reset) {
      await client.createOrReplace(entry);
      console.log(`  reset   ${entry._id}`);
    } else {
      await client.createIfNotExists(entry);
      console.log(`  ensured ${entry._id}`);
    }
  }

  // FAQ (Phase 4): placeholder questions and answers. No avatar, so the plain coral circle shows.
  const faqAnswer =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas at dui ut neque malesuada mattis.";
  const faqItems = [
    "What kind of projects do you take on?",
    "How long does a typical edit take?",
    "Do you work with remote clients?",
    "Can you compose original music for a video?",
    "Which software do you use?",
    "How do I get a quote?",
  ].map((question, index) => ({
    _key: `faq-${index + 1}`,
    _type: "faqItem",
    question,
    answer: faqAnswer,
  }));
  const faq = { _id: "faq", _type: "faq", items: faqItems };

  if (reset) {
    await client.createOrReplace(faq);
    console.log("  reset   faq");
  } else {
    await client.createIfNotExists(faq);
    console.log("  ensured faq");
  }

  // Works (Phase 5): placeholder projects from the design, without covers
  const projectDoc = (key: string, title: string, category: string, date: string) => {
    rank = rank.genNext().genNext();
    return {
      _id: `project-${key}`,
      _type: "project",
      title,
      slug: { _type: "slug", current: key },
      category: categoryRef(category),
      date,
      summary: "[Two or three lines about this project and Steele's role in it]",
      orderRank: rank.toString(),
    };
  };
  const projects = [
    projectDoc("music-composing", "Music Composing", "music", "2026-01-05"),
    projectDoc("podcast-mix", "Podcast Mix", "voice", "2026-05-25"),
    projectDoc("first-novel-chapter", "This is my first novel chapter", "novel", "2026-09-09"),
    projectDoc("short-film", "Short Film", "3d", "2026-09-09"),
    projectDoc("mindstep-soundtrack", "Project Mindstep Soundtrack", "music", "2026-10-07"),
    projectDoc("fan-dubs", "Totally Accurate Fan Dubs", "voice", "2026-10-08"),
    projectDoc("web-novel", "Web Novel Project", "novel", "2025-01-12"),
    projectDoc("3d-environment", "3D Environment Modeling", "3d", "2025-08-19"),
  ];

  for (const project of projects) {
    if (reset) {
      await client.createOrReplace(project);
      console.log(`  reset   ${project._id}`);
    } else {
      await client.createIfNotExists(project);
      console.log(`  ensured ${project._id}`);
    }
    // PROVISIONAL card details, added only where a project has none
    await client
      .patch(project._id)
      .setIfMissing({
        credits: [{ _key: "role", _type: "credit", role: "[Role]", name: "Austen Steele" }],
        tools: ["[Tool one]", "[Tool two]", "[Tool three]"],
        status: "complete",
        links: [
          { _key: "link", _type: "link", label: "[Listen or view]", url: "https://example.com" },
        ],
      })
      .commit();
  }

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
      introRich: richBlocks([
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

    await client.createOrReplace({
      ...about,
      headingRich: richBlocks(
        [
          { text: longText(40).slice(0, 20) },
          { text: longText(40).slice(20), marks: ["highlightCoral"] },
        ],
        "about-heading",
      ),
      photo: { ...currentMedia, alt: longText(150) },
      body: [1, 2, 3].flatMap((n) => richBlocks([{ text: longText(400) }], `about-${n}`)),
      role: longText(40),
      offHours: longText(40),
      skillChips: ["video", "voice", "3d", "render", "music", "novel", "video", "voice"].map(
        (slug, index) => ({
          _key: `chip-${index}`,
          _type: "skillChip",
          label: longText(30),
          description: longText(100),
          category: categoryRef(slug),
        }),
      ),
    });
    console.log("  filled  about to its limits");

    for (const entry of educationEntries) {
      await client.createOrReplace({
        ...entry,
        title: longText(50),
        subtitle: longText(50),
        description: longText(200),
      });
    }
    for (const entry of experienceEntries) {
      await client.createOrReplace({
        ...entry,
        organization: longText(50),
        role: longText(50),
        description: longText(200),
      });
    }
    // One ongoing entry of each kind (no end year), to test that they sort first
    await client.createOrReplace({
      _id: "education-ongoing",
      _type: "education",
      title: longText(50),
      subtitle: longText(50),
      startYear: 2025,
      description: longText(200),
    });
    await client.createOrReplace({
      _id: "experience-ongoing",
      _type: "experience",
      organization: longText(50),
      role: longText(50),
      startYear: 2025,
      description: longText(200),
    });
    await client.createOrReplace({
      ...sectionCopy,
      aboutLabel: longText(20),
      educationHeading: longText(30),
      experienceHeading: longText(30),
      faqLabel: longText(20),
      faqHeading: longText(40),
      faqHeadingAccent: longText(30),
      faqListLabel: longText(30),
      faqPrompt: longText(60),
      worksHeading: longText(40),
      worksIntro: longText(120),
      worksMadeWithLabel: longText(20),
      worksReadMoreLabel: longText(20),
      worksComingSoon: longText(40),
    });
    console.log("  filled  education, experience and section copy to their limits");

    await client.createOrReplace({
      ...faq,
      items: Array.from({ length: 12 }, (_, index) => ({
        _key: `faq-${index + 1}`,
        _type: "faqItem",
        question: longText(80),
        answer: longText(250),
      })),
    });
    console.log("  filled  faq to its limits");

    // 14 more projects at their limits, so Show more, search and the filters have enough to work on
    const slugs = ["music", "voice", "novel", "3d", "video", "render", "test-1"];
    for (let n = 1; n <= 14; n++) {
      const month = String((n % 12) + 1).padStart(2, "0");
      const title = `${n} ${longText(35)}`.slice(0, 35);
      await client.createOrReplace({
        ...projectDoc(
          `test-${n}`,
          title,
          slugs[n % slugs.length]!,
          `${n % 2 ? 2026 : 2025}-${month}-15`,
        ),
        summary: longText(500),
        credits: [1, 2, 3].map((i) => ({
          _key: `c${i}`,
          _type: "credit",
          role: longText(30),
          name: longText(40),
        })),
        tools: [1, 2, 3, 4].map((i) => `${i} ${longText(22)}`),
        status: "ongoing",
        links: [1, 2].map((i) => ({
          _key: `l${i}`,
          _type: "link",
          label: longText(50),
          url: "https://example.com",
        })),
      });
    }
    console.log("  filled  14 test projects");
  }

  console.log("Done.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
