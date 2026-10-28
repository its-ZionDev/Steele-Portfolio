import { clsx, type ClassValue } from "clsx";

/**
 * Joins class names, skipping empty values.
 * Deliberately no tailwind-merge: our Tailwind theme is replaced with custom names,
 * and a merger that does not know them would drop classes. Each component owns its
 * classes through small lookup maps instead, so conflicts cannot arise.
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
