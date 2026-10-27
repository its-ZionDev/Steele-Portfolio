import { createHmac } from "node:crypto";

/**
 * Sends a correctly signed webhook request to the local production server,
 * the way Sanity will. Usage: npx tsx scripts/test-revalidate.ts siteSettings
 * The signature format below is my understanding of Sanity's; if it returns 401, tell me.
 */
async function main() {
  process.loadEnvFile(".env.local");
  const secret = process.env.SANITY_REVALIDATE_SECRET?.trim();
  if (!secret) throw new Error("SANITY_REVALIDATE_SECRET is missing from .env.local.");

  const type = process.argv[2] ?? "siteSettings";
  const body = JSON.stringify({ _type: type });
  const timestamp = Date.now();
  const signature = createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("base64url");

  const res = await fetch("http://localhost:3000/api/revalidate", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "sanity-webhook-signature": `t=${timestamp},v1=${signature}`,
    },
    body,
  });

  console.log(res.status, await res.text());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
