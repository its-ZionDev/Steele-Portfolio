/**
 * Reads a design value from the CSS variables that tokens.css exposes (generated from styles/tokens.ts).
 * Code that runs in the browser uses this instead of importing the tokens file, so the whole tokens object
 * stays out of the browser bundle. Call it only in the browser, inside an effect or an event handler,
 * never while a module is loading.
 */
const cache = new Map<string, string>();

export function cssToken(name: string): string {
  const known = cache.get(name);
  if (known !== undefined) return known;

  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  if (!value) {
    // A miss is not remembered, so a later call can still find the value
    if (process.env.NODE_ENV !== "production") console.warn(`Missing CSS variable ${name}`);
    return value;
  }
  cache.set(name, value);
  return value;
}

/** A token as a plain number: a unitless value as it is, a value with a unit (350ms) by its number. */
export function cssNumber(name: string): number {
  return Number.parseFloat(cssToken(name));
}

/** A time token in milliseconds. The browser may report 350ms as .35s, so the unit is read, not assumed. */
export function cssMs(name: string): number {
  const value = cssToken(name);
  const number = Number.parseFloat(value);
  if (value.endsWith("ms")) return number;
  return value.endsWith("s") ? number * 1000 : number;
}
