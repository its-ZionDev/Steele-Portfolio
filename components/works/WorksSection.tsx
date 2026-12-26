import { stegaClean } from "next-sanity";

import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { ComingSoon } from "@/components/works/ComingSoon";
import { WorkRow } from "@/components/works/WorkRow";
import { WorksBrowser } from "@/components/works/WorksBrowser";
import { categoryDot, groupByYear } from "@/lib/works";
import type { WorksQueryResult } from "@/sanity.types";
import { tokens } from "@/styles/tokens";

/** The Works section: the hanging tab, then the filterable timeline, or the coming-soon drawing. */
export function WorksSection({ data }: { data: WorksQueryResult | null }) {
  const projects = data?.projects ?? [];
  const items = groupByYear(projects.map((p) => ({ ...p, date: stegaClean(p.date) })))
    .flatMap((group) => group.projects.map((project) => ({ year: group.year, project })))
    .map(({ year, project }, index) => ({
      id: project._id,
      year,
      category: stegaClean(project.category?.slug) ?? "",
      haystack: stegaClean(`${project.title} ${project.category?.title ?? ""}`).toLowerCase(),
      row: (
        <WorkRow
          project={project}
          index={index}
          madeWithLabel={data?.copy?.worksMadeWithLabel}
          readMoreLabel={data?.copy?.worksReadMoreLabel}
        />
      ),
    }));

  const chips = [
    { slug: "all", title: "All", dot: "bg-text-muted", count: items.length },
    ...(data?.categories ?? []).map((category) => {
      const slug = stegaClean(category.slug) ?? category._id;
      return {
        slug,
        title: category.title,
        dot: categoryDot(stegaClean(category.color)),
        count: items.filter((item) => item.category === slug).length,
      };
    }),
  ];

  const heading = data?.copy?.worksHeading ?? "";

  return (
    <Section id="works" labelledBy="works-heading" className="bg-bg pt-0 text-text">
      <div className="mx-auto flex flex-col gap-12 tablet:gap-16">
        <h2
          id="works-heading"
          className="self-center rounded-b-lg bg-accent-3 px-12 py-5 text-about-label uppercase"
        >
          <span className="text-trim">{stegaClean(heading).trim() ? heading : "Works"}</span>
        </h2>
        {data?.copy?.worksIntro ? <p className="text-center">{data.copy.worksIntro}</p> : null}
        {items.length === 0 ? (
          <ComingSoon text={data?.copy?.worksComingSoon} />
        ) : (
          <>
            <WorksBrowser
              items={items}
              chips={chips}
              pageSize={Number(tokens.layout.worksPageSize)}
              searchIcon={<Icon name="search" size="sm" />}
              desktopMin={tokens.breakpoint.desktop}
            />
          </>
        )}
      </div>
    </Section>
  );
}
