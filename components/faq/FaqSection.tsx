import { stegaClean } from "next-sanity";

import { FaqChatLoader } from "@/components/faq/FaqChatLoader";
import { StatusDot } from "@/components/ui/AvailabilityBadge";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { SanityImage } from "@/components/ui/SanityImage";
import { Section } from "@/components/ui/Section";
import { availabilityFor, availabilityStatusFor } from "@/lib/availability";
import { IMAGE_SIZES } from "@/lib/imageSizes";
import { initials } from "@/lib/initials";
import type { FaqQueryResult } from "@/sanity.types";

/** The FAQ section: label, heading and the chat. Hidden when there are no questions. */
export function FaqSection({ data }: { data: FaqQueryResult | null }) {
  const items = (data?.faq?.items ?? [])
    .map((item) => ({
      key: item._key,
      question: stegaClean(item.question ?? "").trim(),
      answer: stegaClean(item.answer ?? "").trim(),
      voiceUrl: item.voiceUrl ? stegaClean(item.voiceUrl) : null,
    }))
    .filter((item) => item.question && item.answer);

  if (items.length === 0) return null;

  const avatar = data?.faq?.avatar;
  const hasAvatar = Boolean(avatar?.image?.asset?._id);
  const name = stegaClean(data?.settings?.siteName ?? "").trim() || "Steele";

  // The dot always shows. The line of text under the name hides when there is no availability text.
  const status = availabilityStatusFor(data?.settings);
  const availability = availabilityFor(data?.settings);
  const statusLine = availability ? stegaClean(availability.text).trim() || null : null;

  const prompt =
    stegaClean(data?.copy?.faqPrompt ?? "").trim() ||
    "Pick one of the most frequently asked questions";
  const listLabel = stegaClean(data?.copy?.faqListLabel ?? "").trim() || "Suggested questions";

  // The heading has a coral part and an optional cream part. Without any heading text, the default is shown.
  const headingRaw = data?.copy?.faqHeading ?? "";
  const hasHeading = Boolean(stegaClean(headingRaw).trim());
  const heading = hasHeading ? headingRaw : "You Ask,";
  const accentRaw = data?.copy?.faqHeadingAccent ?? "";
  const accent = hasHeading ? (stegaClean(accentRaw).trim() ? accentRaw : "") : "I Answer";

  return (
    <Section id="faq" labelledBy="faq-heading" className="bg-ink">
      <div className="flex flex-col items-center gap-6 text-center tablet:gap-8">
        {data?.copy?.faqLabel ? (
          <p className="text-about-label inline-flex h-(--layout-faq-pill-height) min-w-(--layout-faq-pill-width) items-center justify-center rounded-full bg-accent-2 px-8 text-paper uppercase">
            <span className="text-trim">{data.copy.faqLabel}</span>
          </p>
        ) : null}
        <Heading level={2} size="xl" id="faq-heading" className="text-accent-3">
          {heading}
          {accent ? (
            <>
              {" "}
              <span className="text-paper">{accent}</span>
            </>
          ) : null}
        </Heading>
        <div className="w-full">
          <FaqChatLoader
            items={items}
            name={name}
            initial={initials(name, 1)}
            status={statusLine}
            statusDot={<StatusDot status={status} />}
            prompt={prompt}
            listLabel={listLabel}
            icons={{
              reset: <Icon name="reset" size="sm" />,
              seen: <Icon name="check-double" size="sm" />,
              asked: <Icon name="check" size="sm" />,
              play: <Icon name="play" size="md" className="fill-current" />,
              pause: <Icon name="pause" size="md" className="fill-current" />,
            }}
            avatar={
              hasAvatar ? (
                <SanityImage
                  image={avatar?.image}
                  alt={avatar?.alt}
                  decorative
                  ratio="fill"
                  sizes={IMAGE_SIZES.faqAvatar}
                />
              ) : null
            }
          />
        </div>
      </div>
    </Section>
  );
}
