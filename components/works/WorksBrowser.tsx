"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { prefersReducedMotion } from "@/lib/reducedMotion";

export type WorkItem = {
  id: string;
  year: string;
  category: string;
  /** Lower-case title and category, for the search box. */
  haystack: string;
  /** The row, drawn on the server. */
  row: ReactNode;
};

type Chip = { slug: string; title: ReactNode; dot: string; count: number };

type Props = {
  items: WorkItem[];
  chips: Chip[];
  pageSize: number;
  searchIcon: ReactNode;
  /** From this width the rows act as a list with one preview panel. */
  desktopMin: string;
};

const PILL =
  "focus-ring inline-flex min-h-(--layout-tap-target) cursor-pointer items-center gap-2 rounded-full px-5";

/** Search, category chips and Show more over rows that arrive newest year first. */
export function WorksBrowser({ items, chips, pageSize, searchIcon, desktopMin }: Props) {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(pageSize);

  const needle = query.trim().toLowerCase();
  const matched = items.filter(
    (item) => (active === "all" || item.category === active) && item.haystack.includes(needle),
  );
  const shown = matched.slice(0, limit);
  const years = [...new Set(shown.map((item) => item.year))];

  const list = useRef<HTMLDivElement>(null);

  // Desktop shows one project at a time: one row is always open, and opening another closes it
  useEffect(() => {
    const box = list.current;
    if (!box) return;
    const wide = window.matchMedia(`(min-width: ${desktopMin})`);
    const rows = () => [...box.querySelectorAll("details")];
    const keepOne = (chosen?: HTMLDetailsElement) => {
      if (!wide.matches) return;
      const all = rows();
      const keep = chosen ?? all.find((row) => row.open) ?? all[0];
      all.forEach((row) => (row.open = row === keep));
    };
    const onToggle = (event: Event) => {
      const row = event.target as HTMLDetailsElement;
      if (row.open) keepOne(row);
    };
    const onClick = (event: MouseEvent) => {
      const summary = (event.target as Element).closest("summary");
      // The selected project stays selected
      if (wide.matches && summary?.closest("details")?.open) event.preventDefault();
    };
    const onResize = () => keepOne();

    keepOne();
    box.addEventListener("toggle", onToggle, true); // toggle does not bubble
    box.addEventListener("click", onClick);
    wide.addEventListener("change", onResize);
    return () => {
      box.removeEventListener("toggle", onToggle, true);
      box.removeEventListener("click", onClick);
      wide.removeEventListener("change", onResize);
    };
  }, [desktopMin, active, query, limit]);

  // Hero tags, filmstrip frames and Recent works link to #works-{category}: apply that filter
  useEffect(() => {
    const open = (hash: string) => {
      if (!hash.startsWith("#works-")) return false;
      setActive(hash.slice("#works-".length));
      setQuery("");
      setLimit(pageSize);
      const behavior = prefersReducedMotion() ? "auto" : "smooth";
      document.getElementById("works")?.scrollIntoView({ behavior });
      return true;
    };
    // Listened for on the way down, so clicking the same link twice still works
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a[href*="#works-"]');
      const href = link?.getAttribute("href");
      if (!href || !open(href.slice(href.indexOf("#")))) return;
      event.preventDefault();
      history.replaceState(null, "", href);
    };
    const onHash = () => open(window.location.hash);

    const first = requestAnimationFrame(onHash); // a shared link that already has the hash
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHash);
    return () => {
      cancelAnimationFrame(first);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, [pageSize]);

  const show = (slug: string, text: string) => {
    setActive(slug);
    setQuery(text);
    setLimit(pageSize);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="mb-6 flex flex-col gap-6 tablet:mb-10 desktop:flex-row-reverse desktop:items-center desktop:border-y desktop:border-(--layout-work-line) desktop:py-4">
        <label className="flex items-center gap-3 rounded-full focus-ring-within border border-ink bg-transparent px-5 desktop:w-1/3">
          {searchIcon}
          <input
            type="search"
            value={query}
            onChange={(event) => show(active, event.target.value)}
            placeholder="Search by title or category"
            aria-label="Search projects by title or category"
            className="min-h-(--layout-tap-target) w-full bg-transparent py-3 outline-hidden"
          />
        </label>

        <div className="flex flex-wrap justify-center gap-2 desktop:flex-1 desktop:justify-start">
          {chips.map((chip) => (
            <button
              key={chip.slug}
              type="button"
              aria-pressed={active === chip.slug}
              onClick={() => show(chip.slug, query)}
              className={`${PILL} border ${active === chip.slug ? "border-ink bg-ink text-paper" : "border-(--layout-work-line)"}`}
            >
              <span aria-hidden="true" className={`size-2 rounded-full ${chip.dot}`} />
              {/* Both trimmed to the letters, so the smaller number centres with the name */}
              <span className="text-trim">{chip.title}</span>
              <span className="text-trim text-xs">{chip.count}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {matched.length} projects found
      </p>

      {/* The desktop panel is placed against this box, so nothing between it and a row is positioned */}
      <div
        ref={list}
        className={`relative ${matched.length ? "desktop:min-h-(--layout-work-panel-min-height)" : ""}`}
      >
        <div className="flex flex-col gap-6 desktop:w-5/12 desktop:gap-2">
          {years.map((year) => (
            <div key={year}>
              <h3 className="pb-2 pl-8 text-xl desktop:pl-4">{year}</h3>
              <ul>
                {shown
                  .filter((item) => item.year === year)
                  .map((item) => (
                    <li key={item.id}>{item.row}</li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {matched.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-8 text-center">
          <p>No projects match.</p>
          <button
            type="button"
            onClick={() => show("all", "")}
            className={`${PILL} bg-ink text-paper`}
          >
            Show all
          </button>
        </div>
      ) : null}

      {matched.length > shown.length ? (
        <button
          type="button"
          onClick={() => setLimit(limit + pageSize)}
          className={`${PILL} self-center bg-ink text-paper`}
        >
          Show more
        </button>
      ) : null}
    </div>
  );
}
