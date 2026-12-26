import { stegaClean } from "next-sanity";

import { FilmstripCycle, type FilmFrame } from "@/components/about/FilmstripCycle";
import { WorkArt } from "@/components/ui/RecentWorkArt";
import { SanityImage } from "@/components/ui/SanityImage";
import { IMAGE_SIZES } from "@/lib/imageSizes";
import type { AboutQueryResult } from "@/sanity.types";

/** The data field is still called skillChips (renaming it needs a migration), but each item is a filmstrip frame. */
type Chips = NonNullable<NonNullable<AboutQueryResult["about"]>["skillChips"]>;

const hasPicture = (chip: Chips[number]) => Boolean(chip.image?.image?.asset?._id);

/** The film strip: landscape frames between two rows of film holes, with the selected frame's title below it. */
export function Filmstrip({ chips }: { chips: Chips }) {
  if (chips.length === 0) return null;

  const frames: FilmFrame[] = chips.map((chip, index) => {
    const title = chip.label ?? "";
    const description =
      chip.description && stegaClean(chip.description).trim() ? chip.description : null;

    return {
      key: chip._key,
      label: stegaClean(title).trim(),
      title,
      description,
      category: chip.category?.title ?? null,
      href: chip.category?.slug ? `#works-${stegaClean(chip.category.slug)}` : null,
      visual: hasPicture(chip) ? (
        <span className="absolute inset-0 block">
          <SanityImage
            image={chip.image?.image}
            alt={chip.image?.alt ?? title}
            decorative={chip.image?.decorative}
            ratio="fill"
            sizes={IMAGE_SIZES.aboutFrame}
          />
        </span>
      ) : (
        <WorkArt icon={chip.category?.icon} index={index} />
      ),
    };
  });

  return (
    <>
      <FilmstripCycle frames={frames} />
    </>
  );
}
