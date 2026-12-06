# Schema migrations

Adding a field needs no migration (the site treats a missing value as empty).
Renaming, removing or restructuring a field does. Only the developer runs these.

The Sanity CLI needs the project ID whenever `--dataset` is given. The project ID is
`a4n5cmrq` for now. **It changes at handover**, when Steele's own project replaces this
one, so update every command in this file then. The flag is spelled `--project` on
`migration run` and `--project-id` on `documents query`, because the CLI has not unified
them yet. **Always pass `--dataset` explicitly.** Without it the CLI uses the dataset in
`.env.local`, which may be production.

## The routine (expand, migrate, contract)

1. **Expand.** Add the new field and keep the old one. Make the site read both,
   for example `coalesce(newField, oldField)` in the query.
2. **Write the migration as code:** `npx sanity migration create "descriptive title"`.
   The "Rename a field" and "Rename an object type" templates cover the common cases.
3. **Dry run first** (it is the default):
   `npx sanity migration run <id> --project a4n5cmrq --dataset staging`.
   A dry run lists every patch the migration would send, even ones that change nothing
   (`setIfMissing`, for example). Confirm the real result with a query on staging instead
   of expecting an empty list. A dry run can also read a local backup instead of the live
   data: add `--from-export backups/production-YYYY-MM-DD.tar.gz`.
4. **Test on staging.** Copy production into staging (see below), run the migration there
   with `--no-dry-run`, check the result with a query, and point a preview deployment at
   staging.
5. **Back up production** right before running on it (see below).
6. **Run on production:**
   `npx sanity migration run <id> --project a4n5cmrq --dataset production --no-dry-run`.
   Read the confirmation line before answering: it names the dataset and the project.
   If the revalidation webhook exists, pause it first (Sanity dashboard, API, Webhooks)
   and re-enable it afterwards, because every changed document would otherwise trigger
   a refresh.
7. Check the site, then **contract**: remove the old field and the `coalesce`.
8. Run `npx sanity schema validate` and add a line to the log below.

## Backups and copying production to staging

Full export with assets (before any production migration, and before major changes):

    npx sanity datasets export production backups/production-YYYY-MM-DD.tar.gz

Replace staging with a copy of production:

    npx sanity datasets import backups/production-YYYY-MM-DD.tar.gz staging --replace

The `backups/` folder is ignored by Git, because it holds real content. Keep the original
audio and render files on Steele's own computer or drive as the final copy.

## Checking data from the command line

    npx sanity documents query "*[_id == 'siteSettings'][0]{tagline}" --project-id a4n5cmrq --dataset staging --api-version 2026-10-26

## Change log

| Date       | Migration                      | What changed                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-10-29 | Routine set up                 | Nothing changed in production                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 2026-10-29 | practice-run (staging only)    | Set an empty `tagline` on Site settings where it was missing. Production untouched. The migration file was deleted afterwards                                                                                                                                                                                                                                                                                                                         |
| 2026-10-30 | availability-status            | Expand and migrate on staging and production: new `availabilityStatus`, `busyText` and `bookedText` filled from the old `isAvailable` and `unavailableText`. Backup: `backups/production-before-availability-status.tar.gz`. Old fields removed in a later entry                                                                                                                                                                                      |
| 2026-10-31 | remove-old-availability-fields | Contract step on staging and production: unset `isAvailable` and `unavailableText` after the new fields were confirmed. Backup: `backups/production-before-remove-old-availability.tar.gz`. Old fields removed from the schema, the `coalesce` fallback removed from the queries, new fields made required                                                                                                                                            |
| 2026-11-01 | remove-hero-card               | Staging only: unset the old `heroCard` text fields. Production had none. Backup: `backups/production-before-hero-media.tar.gz`. The hero card now holds an image or GIF (`heroMedia`, required), seeded with a plain placeholder.                                                                                                                                                                                                                     |
| 2026-11-12 | intro-highlights               | Expand and migrate on staging and production: new rich text `introRich` filled from the old `intro`, with the old `highlight` phrase marked gold. Backup: `backups/production-before-intro-highlights.tar.gz`. Old `intro` and `highlight` removed in a later entry                                                                                                                                                                                   |
| 2026-12-06 | faq-heading-split              | One-time seed block on staging and production: `faqHeading` ("You Ask, I Answer") became `faqHeading` ("You Ask,") plus the new optional `faqHeadingAccent` ("I Answer"), only where the old default was still untouched. Not run through `sanity migration`, so no dry run and no export, because one document changed and Studio can undo it. The block was removed from `scripts/seed.ts` afterwards. No contract step, since no field was removed |
