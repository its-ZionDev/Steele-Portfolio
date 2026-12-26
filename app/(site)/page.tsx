import { stegaClean } from "next-sanity";

import { HeroPanel } from "@/components/hero/HeroPanel";
import { Monitor } from "@/components/hero/Monitor";
import { RecentWorks } from "@/components/hero/RecentWorks";
import { GrainDefs } from "@/components/ui/RecentWorkArt";
import { TimelineStage } from "@/components/hero/timeline/TimelineStage";
import { Transcript } from "@/components/hero/Transcript";
import { Header } from "@/components/layout/Header";
import { TicketSection } from "@/components/ticket/TicketSection";
import { Section } from "@/components/ui/Section";
import { AboutSection } from "@/components/about/AboutSection";
import { sanityFetch } from "@/sanity/lib/fetch";
import { FaqSection } from "@/components/faq/FaqSection";
import { aboutQuery, faqQuery, headerHeroQuery, worksQuery } from "@/sanity/lib/queries";
import { WorksSection } from "@/components/works/WorksSection";

/**
 * The name and greeting clip is always shown. These two are only a safety net for when Sanity returns
 * nothing (for example before the first seed). Studio does not allow either field to be empty.
 */
const FALLBACK_GREETING = "Hey, I'm";
const FALLBACK_NAME = "Steele";

export default async function HomePage() {
  // The three reads do not depend on each other, so they run together
  const [data, aboutData, faqData, worksData] = await Promise.all([
    sanityFetch({ query: headerHeroQuery, tags: ["siteSettings", "hero"] }),
    sanityFetch({
      query: aboutQuery,
      tags: ["about", "sectionCopy", "siteSettings", "education", "experience"],
    }),
    sanityFetch({ query: faqQuery, tags: ["faq", "sectionCopy", "siteSettings"] }),
    sanityFetch({ query: worksQuery, tags: ["project", "category", "sectionCopy"] }),
  ]);

  const siteName = data?.settings?.siteName ?? "";
  const name = stegaClean(siteName).trim() ? siteName : FALLBACK_NAME;
  const greeting = data?.hero?.greeting?.trim() || FALLBACK_GREETING;
  const roles = (data?.hero?.roleTags ?? []).map(
    (tag: { label?: string | null; category?: { slug?: string | null } | null }) => ({
      title: tag.label ?? "",
      slug: stegaClean(tag.category?.slug),
    }),
  );

  // Recent works: the four newest projects. Until project pages exist, each one opens its Works filter.
  const recent = [...(worksData?.projects ?? [])]
    .sort((a, b) => (stegaClean(b.date) ?? "").localeCompare(stegaClean(a.date) ?? ""))
    .slice(0, 4)
    .map((project) => ({
      id: project._id,
      title: stegaClean(project.title) ?? "",
      category: project.category?.title ?? "",
      categoryIcon: stegaClean(project.category?.icon),
      cover: project.cover,
      href: `#works-${stegaClean(project.category?.slug)}`,
    }));

  return (
    /*
      One ink surface behind the header and the page content, so the edge between the header and the hero
      can never show the page color through a fractional pixel. Because of this, every section sets its
      own background through its className (for example bg-paper for a cream one).
    */
    <div className="bg-ink">
      <Header settings={data?.settings ?? null} />
      <main>
        {/* The grain filter the drawn pictures share, so it is on the page only once */}
        <GrainDefs />
        {/*
          On a phone the hero's top padding is the normal section padding, the same as the bottom.
          On tablet and up the top padding is the space the open menu fills, so the page does not move
          when the menu opens.
        */}
        <Section id="hero" className="bg-ink tablet:pt-(--layout-hero-top)">
          <TimelineStage greeting={greeting} name={name} roles={roles} />

          <div className="mt-(--layout-hero-panel-gap)">
            <HeroPanel
              monitor={
                <Monitor media={data?.hero?.heroMedia} email={data?.settings?.contactEmail} />
              }
              transcript={
                <Transcript
                  speakerName={data?.hero?.speakerName}
                  speakerAvatar={data?.hero?.speakerAvatar}
                  introRich={data?.hero?.introRich}
                  statement={data?.hero?.statement}
                  thirdLine={data?.hero?.thirdLine}
                  replyTime={data?.hero?.replyTime}
                  turnaround={data?.hero?.turnaround}
                  tools={data?.hero?.tools}
                />
              }
              works={<RecentWorks works={recent} />}
            />
          </div>
        </Section>
        <TicketSection tickets={data?.hero?.tickets} />
        <AboutSection data={aboutData} />
        <FaqSection data={faqData} />
        <WorksSection data={worksData} />
      </main>
    </div>
  );
}
