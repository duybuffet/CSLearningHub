// One chapter in the build-time search index (see vite-plugin-search-index.ts).
// Pairs are [en, vi]; vi is '' when the chapter has no translation.
export interface SearchEntry {
  file: string;
  title: [string, string];
  tagline: [string, string];
  /** [section index, en heading, vi heading] */
  sections: [number, string, string][];
  /** [section index, term]: **bold** terms from either language */
  terms: [number, string][];
}
