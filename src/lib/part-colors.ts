// Each part of the book gets its own folder colour in the contents, cycling through
// the palette (light/dark share the same mid-tone fills, like coloured file tabs).
const PART_COLORS = ['#d5b07a', '#3fa456', '#7c63d0', '#e8834d', '#2f86ce', '#2a9d8f', '#d9577a', '#8c9a3c', '#64728a'];

export function partColor(partIndex: number): string {
  return PART_COLORS[partIndex % PART_COLORS.length];
}
