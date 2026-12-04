import { stegaClean } from "next-sanity";

const FALLBACK_LABEL = "About";

type AboutFactsProps = {
  /** The small label at the top of the card, from Section copy. */
  label?: string | null;
  role?: string | null;
  /** Null hides the age (switched off, or no valid birth date). */
  age: number | null;
  offHours?: string | null;
};

/** The clapperboard card: a label and up to three quick facts. */
export function AboutFacts({ label, role, age, offHours }: AboutFactsProps) {
  const facts: { term: string; value: string }[] = [];
  if (role && stegaClean(role).trim()) facts.push({ term: "Role", value: role });
  if (age !== null) facts.push({ term: "Age", value: String(age) });
  if (offHours && stegaClean(offHours).trim()) {
    facts.push({ term: "Off Hours", value: offHours });
  }

  return (
    <div className="overflow-hidden rounded-bar bg-ink text-paper">
      <div aria-hidden className="clapper-stripes" />
      <div className="p-(--layout-about-board-pad)">
        <p className="text-about-label uppercase">
          {label && stegaClean(label).trim() ? label : FALLBACK_LABEL}
        </p>
        <div aria-hidden className="divider-dashed mt-3 w-full" />
        {facts.length > 0 && (
          <dl className="mt-4 flex flex-wrap justify-between gap-x-8 gap-y-4">
            {facts.map((fact) => (
              <div key={fact.term} className="min-w-0">
                <dt className="text-about-fact-label">{fact.term}</dt>
                <dd className="text-about-fact-value wrap-break-word text-accent-1">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}
