import { revalidatePath, revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

/** Document types whose change affects every page (the layout reads them). */
const SITE_WIDE = new Set(["theme", "siteSettings"]);

type WebhookBody = { _type?: string };

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { message: "Revalidation secret is not configured." },
      { status: 500 },
    );
  }

  const { isValidSignature, body } = await parseBody<WebhookBody>(req, secret);

  if (!isValidSignature) {
    return NextResponse.json({ message: "Invalid signature." }, { status: 401 });
  }
  if (!body?._type) {
    return NextResponse.json({ message: "Missing _type in the webhook body." }, { status: 400 });
  }

  // Expire the pages that read this document type (immediate, because Sanity is waiting on us).
  revalidateTag(body._type, { expire: 0 });

  // The theme and site settings are read by the root layout, so they refresh every page.
  if (SITE_WIDE.has(body._type)) revalidatePath("/", "layout");

  return NextResponse.json({ revalidated: body._type, now: Date.now() });
}
