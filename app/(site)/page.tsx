import { siteSettingsQuery } from "@/sanity/lib/queries";
import { sanityFetch } from "@/sanity/lib/fetch";

export default async function HomePage() {
  const settings = await sanityFetch({
    query: siteSettingsQuery,
    tags: ["siteSettings"],
  });

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold text-accent-1">
        {settings?.siteName ?? "Not published yet"}
      </h1>
      <p className="mt-4 text-base text-text-muted">
        {settings
          ? `${settings.isAvailable ? settings.availableText : settings.unavailableText}`
          : "Publish Site settings in Studio to see data here."}
      </p>
    </main>
  );
}
