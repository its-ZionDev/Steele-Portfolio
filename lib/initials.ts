/** The first letters of the first words of a name, in capitals, for round badges without a photo. */
export function initials(name: string, count = 2): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, count)
    .map((word) => Array.from(word)[0] ?? "")
    .join("")
    .toUpperCase();
}
