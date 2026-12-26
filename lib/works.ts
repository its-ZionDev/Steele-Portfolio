const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "June",
  "July",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];

/** "2026-09-09" as "Sept 09, 2026". Reads the text itself, so no time zone can move the day. */
export function formatProjectDate(date: string): string {
  const [year, month, day] = date.split("-");
  return `${MONTHS[Number(month) - 1]} ${day}, ${year}`;
}

/** Newest year first. Inside a year the incoming order is kept (the drag order from Studio). */
export function groupByYear<T extends { date?: string | null }>(projects: T[]) {
  const years = new Map<string, T[]>();
  for (const project of projects) {
    if (!project.date) continue;
    const year = project.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), project]);
  }
  return [...years]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([year, items]) => ({ year, projects: items }));
}

const DOTS: Record<string, string> = {
  gold: "bg-accent-1",
  teal: "bg-accent-2",
  coral: "bg-accent-3",
};

/** The dot class for a category's color. Grey, empty and unknown are all the muted color. */
export const categoryDot = (color: string | null | undefined) =>
  DOTS[color ?? ""] ?? "bg-text-muted";
