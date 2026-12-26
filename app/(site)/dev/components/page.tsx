import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defineQuery } from "next-sanity";

import { Button } from "@/components/ui/Button";
import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Heading } from "@/components/ui/Heading";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SanityImage } from "@/components/ui/SanityImage";
import { Section } from "@/components/ui/Section";
import { sanityFetch } from "@/sanity/lib/fetch";
import { siteSettingsQuery } from "@/sanity/lib/queries";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { SocialIconLink } from "@/components/ui/SocialIconLink";
import { ComingSoon } from "@/components/works/ComingSoon";

export const metadata: Metadata = {
  title: "Components (dev)",
  robots: { index: false, follow: false },
};

const testImageQuery = defineQuery(`
  *[_id == "siteSettings"][0].seo.shareImage{
    asset->{ _id, metadata{ lqip, dimensions } },
    hotspot,
    crop
  }
`);

const ICONS: IconName[] = [
  "music",
  "microphone",
  "headphones",
  "book",
  "pen",
  "cube",
  "image",
  "video",
  "clapper",
  "star",
  "play",
  "link",
  "mail",
  "copy",
  "arrow-up",
  "chevron-down",
  "check",
];

export default async function DevComponentsPage() {
  // This page exists for development only. Visitors get the 404.
  if (process.env.NODE_ENV === "production") notFound();

  const settings = await sanityFetch({
    query: siteSettingsQuery,
    tags: ["siteSettings"],
  });

  const testImage = await sanityFetch({ query: testImageQuery, tags: ["siteSettings"] });

  return (
    <main className="min-h-screen p-8">
      <div className="flex flex-wrap items-center gap-4">
        <AvailabilityBadge status="available" text="Available for work" />
        <AvailabilityBadge status="busy" text="Working on a project" />
        <AvailabilityBadge status="booked" text="Fully booked" />
        <AvailabilityBadge status="available" text="Wide Mmm Www Wide Mmm Www Wide Mmm Www W" />
      </div>
      <h1 className="text-2xl font-bold text-accent-1">
        {settings?.siteName ?? "Not published yet"}
      </h1>
      <p className="mt-4 text-base text-text-muted">
        {settings
          ? `${settings.isAvailable ? settings.availableText : settings.unavailableText}`
          : "Publish Site settings in Studio to see data here."}
      </p>

      <Section id="test" labelledBy="test-heading" className="mt-8 bg-surface">
        <Heading id="test-heading" level={2} size="xl">
          Section test
        </Heading>
        <Heading level={3} size="lg" className="mt-4">
          Aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
        </Heading>
      </Section>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button>Download CV</Button>
        <Button variant="secondary">Open Project</Button>
        <Button variant="outline" size="lg">
          Send message
        </Button>
        <Button disabled>Disabled</Button>
        <Button href="#test">Link button</Button>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Chip>Neutral tag</Chip>
        <Chip tone="accent-1">Gold</Chip>
        <Chip tone="accent-2">Teal</Chip>
        <Chip tone="accent-3">Coral</Chip>
        <Chip selected={false}>All 10</Chip>
        <Chip selected>Novel</Chip>
        <Chip href="#test">Composer</Chip>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button>Download my complete portfolio and CV right now ok</Button>
        <Button variant="outline">Send</Button>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Chip>Voice Actor Composer</Chip>
        <Chip tone="accent-2">Sound design and voice acting</Chip>
        <Chip selected>Novel (12)</Chip>
        <Chip href="#test">Sound design and voice acting</Chip>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4 tablet:grid-cols-6">
        {ICONS.map((name) => (
          <div key={name} className="flex flex-col items-center gap-2 text-accent-2">
            <Icon name={name} size="lg" />
            <span className="text-xs text-text">{name}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4 text-text">
        <Icon name="music" size="sm" />
        <Icon name="music" size="md" />
        <Icon name="music" size="lg" />
        <Button>
          <Icon name="mail" size="md" className="mb-1" />
          Send message
        </Button>
      </div>

      <div className="mt-8 grid gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
        <Card className="p-6">
          <CardTitle>Short title</CardTitle>
          <CardDescription className="mt-2">A short description.</CardDescription>
        </Card>

        <Card className="p-6">
          <CardTitle>Exactly thirty-five chars here ok</CardTitle>
          <CardDescription className="mt-2">
            One hundred and twenty characters of description text, which is the longest the Works
            cards are allowed to hold, so it must fit.
          </CardDescription>
        </Card>

        <Card className="p-6" tone="ink">
          <CardTitle>
            A far too long title that goes well past the limit and keeps going on and on until it
            cannot fit
          </CardTitle>
          <CardDescription className="mt-2">
            A far too long description that ignores the limit completely. It keeps adding sentence
            after sentence so the clamp has to cut it off. The card must stay the same shape
            whatever is pasted here, and nothing may spill past its edges.
          </CardDescription>
        </Card>

        <Card className="p-6" tone="alt">
          <CardTitle>
            Unbroken: AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
          </CardTitle>
          <CardDescription className="mt-2">
            https://example.com/an/extremely/long/address/that/has/no/spaces/at/all/and/just/keeps/going/forever
          </CardDescription>
        </Card>
      </div>

      <div className="mt-8 grid gap-6 tablet:grid-cols-3">
        <SanityImage image={testImage} alt="Test photo" sizes="(min-width: 48rem) 33vw, 100vw" />
        <SanityImage image={null} />
        <SanityImage
          image={testImage}
          alt="Natural shape"
          ratio="auto"
          sizes="(min-width: 48rem) 33vw, 100vw"
        />
      </div>
      <div className="flex items-center gap-4">
        <Icon name="youtube" size="lg" />
        <Icon name="instagram" size="lg" />
        <Icon name="x" size="lg" />
        <Icon name="tiktok" size="lg" />
        <Icon name="discord" size="lg" />
      </div>

      <div className="flex items-center gap-4">
        <SocialIconLink platform="instagram" url="https://example.com" />
        <SocialIconLink platform="x" url="https://example.com" />
        <SocialIconLink platform="youtube" url="https://example.com" />
        <SocialIconLink platform="tiktok" url="https://example.com" />
        <SocialIconLink platform="discord" url="https://example.com" />
        <SocialIconLink platform="link" url="https://example.com" />
      </div>
      <div className="bg-paper">
        <ComingSoon />
      </div>
    </main>
  );
}
