/**
 * Joins parts with " · " for mono meta lines (client · year, stack).
 * The space before each dot is non-breaking, so a line never starts with "·":
 * when the line wraps, the dot stays with the item before it.
 * Spaces inside an item are non-breaking too, so "Código abierto" or "Vue 3" never split.
 * Parts that already contain " · " (e.g. "Proyecto propio · Código abierto") are split too.
 */
export function joinDots(parts: (string | number)[]): string {
  return parts
    .flatMap((p) => String(p).split(' · '))
    .map((item) => item.replaceAll(' ', ' '))
    .join(' · ');
}
