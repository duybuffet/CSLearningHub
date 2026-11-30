/// <reference types="vite/client" />

declare module 'virtual:search-index' {
  import type { SearchEntry } from '@/types/search-index-types';
  const entries: SearchEntry[];
  export default entries;
}
