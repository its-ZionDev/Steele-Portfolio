import { draftMode } from "next/headers";
import type { QueryParams } from "next-sanity";

import { client } from "./client";

const isDev = process.env.NODE_ENV === "development";

/**
 * The only way the site reads from Sanity.
 *
 * Visitors get cached published content, tagged by document type so a webhook can refresh it.
 * In Draft Mode (Presentation tool) it reads unpublished drafts with the read token, uncached,
 * and adds click-to-edit markers to the text. Pass `stega: false` for any value that is not
 * shown as text (colors, URLs, metadata), because those markers would corrupt it.
 */
export async function sanityFetch<const QueryString extends string>({
  query,
  params = {},
  tags,
  stega = true,
}: {
  query: QueryString;
  params?: QueryParams;
  tags: string[];
  stega?: boolean;
}) {
  const preview = (await draftMode()).isEnabled;

  if (preview) {
    const token = process.env.SANITY_API_READ_TOKEN;
    if (!token) throw new Error("Missing SANITY_API_READ_TOKEN, which previews need.");
    return client
      .withConfig({
        useCdn: false,
        token,
        perspective: "drafts",
        stega: stega ? { enabled: true, studioUrl: "/studio" } : false,
      })
      .fetch(query, params, { cache: "no-store" });
  }

  return client.fetch(
    query,
    params,
    isDev
      ? // development: always read fresh, so Studio edits show on reload
        { cache: "no-store" }
      : // production: refreshed at once by the webhook (by tag), and at the latest after a day
        // if the webhook ever fails (keep equal to the revalidate in app/layout.tsx)
        { next: { revalidate: 86400, tags } },
  );
}
