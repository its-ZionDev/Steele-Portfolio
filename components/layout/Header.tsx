import Link from "next/link";

import { HeaderMenuButton, HeaderMenuPanel, MenuProvider } from "@/components/layout/HeaderMenu";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { SanityImage } from "@/components/ui/SanityImage";
import { SocialIconLink } from "@/components/ui/SocialIconLink";
import { availabilityFor } from "@/lib/availability";
import { cn } from "@/lib/cn";
import type { HeaderHeroQueryResult } from "@/sanity.types";

type HeaderProps = {
  settings: NonNullable<HeaderHeroQueryResult["settings"]> | null;
};

export function Header({ settings }: HeaderProps) {
  if (!settings) return null;

  const availability = availabilityFor(settings);
  const socialLinks = (settings.socialLinks ?? []).filter((link) => link.url);
  const showStatusBar = Boolean(availability) || socialLinks.length > 0;

  const socialList = (size: "md" | "sm") =>
    socialLinks.length > 0 ? (
      <ul className={cn("flex shrink-0 items-center", size === "sm" ? "gap-2" : "gap-4")}>
        {socialLinks.map((link) => (
          <li key={link._key} className="flex">
            <SocialIconLink platform={link.platform} url={link.url!} size={size} />
          </li>
        ))}
      </ul>
    ) : null;

  return (
    <MenuProvider>
      {/* bg-ink: the page behind the header is ink, so no cream shows around the phone bars. */}
      <div className="relative z-(--z-header) bg-ink px-(--layout-gutter) pt-4 tablet:p-0">
        <div className="relative z-(--z-raised)">
          {/* lift-border: on a phone the bar's edge is the lighter ink. From tablet width up it is ink again. */}
          <header className="relative z-(--z-raised) flex min-h-(--layout-header-height-mobile) items-center rounded-md border-(length:--border-width-base) lift-border bg-accent-1 text-on-accent-1 tablet:min-h-(--layout-header-height) tablet:rounded-none tablet:border-x-0 tablet:border-t-0 tablet:border-ink">
            <div className="mx-auto flex w-full max-w-(--layout-container-max) flex-wrap items-center gap-x-4 gap-y-3 px-3 py-2 tablet:px-(--layout-gutter) tablet:py-3">
              <Link href="/" className="flex min-w-0 items-center gap-3 focus-ring">
                <span className="relative size-(--layout-logo-size) shrink-0 overflow-hidden rounded-full border-(length:--border-width-base) border-ink bg-accent-3">
                  <SanityImage
                    image={settings.logo?.image}
                    alt={settings.logo?.alt}
                    decorative={settings.logo?.decorative}
                    ratio="square"
                    whenMissing="hide"
                    sizes="100px"
                    priority
                  />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-header-name wrap-break-word">{settings.siteName}</span>
                  {settings.tagline ? (
                    <span className="text-header-tagline text-tagline wrap-break-word">
                      {settings.tagline}
                    </span>
                  ) : null}
                </span>
              </Link>

              <div className="ml-auto flex items-center gap-8">
                <div className="hidden flex-wrap items-center gap-4 tablet:flex">
                  {availability ? (
                    <AvailabilityBadge status={availability.status} text={availability.text} />
                  ) : null}
                  {socialList("md")}
                </div>
                <HeaderMenuButton />
              </div>
            </div>
          </header>

          <HeaderMenuPanel />
        </div>

        {showStatusBar ? (
          // lift-bg and lift-shadow: the status bar is the lighter ink with the same soft shadow as the menu.
          <div className="relative z-0 mx-3 -mt-4 rounded-b-bar lift-bg lift-shadow pt-4 text-paper tablet:hidden">
            <div className="flex min-h-(--layout-status-bar-height) items-center justify-between gap-x-2 px-3">
              {availability ? (
                <AvailabilityBadge
                  status={availability.status}
                  text={availability.text}
                  tone="bar"
                  className="min-w-0 px-0"
                />
              ) : (
                <span />
              )}
              {socialList("sm")}
            </div>
          </div>
        ) : null}
      </div>
    </MenuProvider>
  );
}
