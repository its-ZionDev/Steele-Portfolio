import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Static pages plus tag-based revalidation: read fresh data from the API, not the CDN,
  // so a revalidation after publishing never fetches a stale copy.
  useCdn: false,
});
