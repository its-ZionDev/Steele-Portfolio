/**
 * Steele's age, worked out on the server from the birth date in the STEELE_BIRTH_DATE environment
 * variable (format 2003-05-14). The date never goes into Sanity, because Free-plan datasets are public.
 * Returns null when the variable is missing or invalid, so the age is simply left out.
 */
export function getAge(today: Date = new Date()): number | null {
  const raw = process.env.STEELE_BIRTH_DATE?.trim();
  const match = raw ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw) : null;
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  let age = today.getUTCFullYear() - year;
  const beforeBirthday =
    today.getUTCMonth() + 1 < month ||
    (today.getUTCMonth() + 1 === month && today.getUTCDate() < day);
  if (beforeBirthday) age -= 1;

  return age >= 0 && age < 120 ? age : null;
}
