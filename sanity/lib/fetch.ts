import type { QueryParams } from "next-sanity";

import { client } from "./client";

const isDev = process.env.NODE_ENV === "development";

export async function sanityFetch<const QueryString extends string>({
  query,
  params = {},
  tags,
}: {
  query: QueryString;
  params?: QueryParams;
  tags: string[];
}) {
  return client.fetch(
    query,
    params,
    isDev
      ? // development: always read fresh, so Studio edits show on reload
        { cache: "no-store" }
      : // production: cached until a tag refresh (the webhook) or the daily refresh
        { next: { revalidate: false, tags } },
  );
}
