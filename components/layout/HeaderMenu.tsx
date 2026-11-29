"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/cn";

/** Each accent's dot color and its hover and focus fill. Written out in full so Tailwind can find the classes. */
const ACCENTS = {
  "accent-1": {
    dot: "bg-accent-1",
    fill: "hover:bg-accent-1 hover:text-on-accent-1 hover:border-ink focus-visible:bg-accent-1 focus-visible:text-on-accent-1 focus-visible:border-ink",
  },
  "accent-2": {
    dot: "bg-accent-2",
    fill: "hover:bg-accent-2 hover:text-on-accent-2 hover:border-ink focus-visible:bg-accent-2 focus-visible:text-on-accent-2 focus-visible:border-ink",
  },
  "accent-3": {
    dot: "bg-accent-3",
    fill: "hover:bg-accent-3 hover:text-on-accent-3 hover:border-ink focus-visible:bg-accent-3 focus-visible:text-on-accent-3 focus-visible:border-ink",
  },
} as const;

const LINKS = [
  { label: "Home", href: "/", accent: "accent-1" },
  { label: "About", href: "/#about", accent: "accent-2" },
  { label: "Projects", href: "/#works", accent: "accent-3" },
  { label: "Contact", href: "/#contact", accent: "accent-1" },
] as const;

const BAR =
  "block border-t-(length:--border-width-base) border-ink transition-all duration-(--duration-base) ease-standard";

type MenuContextValue = {
  open: boolean;
  toggle: () => void;
  close: () => void;
  buttonRef: { current: HTMLButtonElement | null };
  panelRef: { current: HTMLDivElement | null };
};

const MenuContext = createContext<MenuContextValue | null>(null);

function useMenu() {
  const value = useContext(MenuContext);
  if (!value) throw new Error("The menu button and panel must sit inside <MenuProvider>.");
  return value;
}

/** Holds the open/closed state for the button and the panel, which sit in different parts of the header. */
export function MenuProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape (and return focus to the button) or on a press outside the menu.
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const value: MenuContextValue = {
    open,
    toggle: () => setOpen((current) => !current),
    close: () => setOpen(false),
    buttonRef,
    panelRef,
  };

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

/** The hamburger button. It morphs into an X while the menu is open. */
export function HeaderMenuButton() {
  const { open, toggle, buttonRef } = useMenu();

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-expanded={open}
      aria-controls="site-menu"
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={toggle}
      className={cn(
        "relative flex min-h-(--layout-tap-target) w-(--layout-menu-bar-long) items-center justify-center before:absolute before:-inset-1",
        "focus-ring",
      )}
    >
      <span aria-hidden="true" className="flex w-(--layout-menu-bar-long) flex-col items-end gap-2">
        <span
          className={cn(
            BAR,
            "w-(--layout-menu-bar-long)",
            open && "translate-y-(--layout-menu-bar-shift) rotate-45",
          )}
        />
        <span
          className={cn(
            BAR,
            "w-(--layout-menu-bar-short)",
            open && "-translate-y-(--layout-menu-bar-shift) -rotate-45",
          )}
        />
      </span>
    </button>
  );
}

export function HeaderMenuPanel() {
  const { open, close, panelRef } = useMenu();

  return (
    <div className="pointer-events-none absolute inset-x-0 top-full -mt-4 overflow-y-clip pb-(--layout-menu-shadow-room)">
      <div
        id="site-menu"
        ref={panelRef}
        className={cn(
          "pointer-events-auto lift-bg lift-shadow rounded-b-bar pt-4 text-paper transition-all duration-(--duration-base) ease-standard tablet:rounded-b-none",
          open ? "visible translate-y-0" : "invisible -translate-y-full",
        )}
      >
        <nav aria-label="Main">
          <ul className="mx-auto flex w-full max-w-(--layout-container-max) flex-col gap-3 px-3 py-5 tablet:flex-row tablet:justify-center tablet:gap-4 tablet:px-(--layout-gutter) tablet:py-(--layout-menu-panel-pad)">
            {LINKS.map((link) => {
              const accent = ACCENTS[link.accent];
              return (
                <li key={link.label} className="flex">
                  <a
                    href={link.href}
                    onClick={close}
                    className={cn(
                      "group flex min-h-(--layout-tap-target) w-full items-center gap-3 rounded-full border-(length:--border-width-base) border-ink-line px-4 text-base tablet:px-6",
                      "transition-colors duration-(--duration-fast) ease-standard",
                      accent.fill,
                      "focus-ring-paper",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-2 shrink-0 rounded-full transition-colors duration-(--duration-fast) ease-standard",
                        accent.dot,
                        "group-hover:bg-ink group-focus-visible:bg-ink",
                      )}
                    />
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
