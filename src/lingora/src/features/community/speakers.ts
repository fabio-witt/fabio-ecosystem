/**
 * Native plus second-language speakers in millions (rounded), by language code.
 * Language lists (sign-up, profile, community) show the biggest languages first.
 */
export const speakersByCode: Record<string, number> = {
  en: 1500, zh: 1200, es: 560, ar: 420, fr: 310, pt: 265, ru: 255, id: 200, de: 135, ja: 125,
  tr: 90, ko: 80, it: 68, uk: 40, pl: 40, nl: 25, sh: 18, el: 13, sv: 13, sk: 7, ca: 10, qu: 8,
  gn: 6.5, no: 5, gsw: 5, ga: 1.8, nah: 1.7, se: 0.03, la: 0, eu: 0.9, cy: 0.9, nap: 5.7, sc: 1,
  co: 0.15, nds: 2.5, oc: 0.4, ast: 0.35, an: 0.03, br: 0.2, gd: 0.06, als: 0.6, yi: 0.6, csb: 0.1,
  szl: 0.5, hsb: 0.02, frr: 0.01, fur: 0.6, lld: 0.03, frp: 0.15, rm: 0.06, mi: 0.19, haw: 0.02,
  kw: 0.003, gv: 0.002, liv: 0.0002, ain: 0.0001, chr: 0.002,
};

/** Sorts languages: most speakers first, then by name. */
export function bySpeakers<T extends { language_code: string | null; name: string }>(languages: T[]): T[] {
  const count = (language: T) => speakersByCode[language.language_code?.toLowerCase() ?? ''] ?? 0;
  return [...languages].sort((a, b) => count(b) - count(a) || a.name.localeCompare(b.name));
}
