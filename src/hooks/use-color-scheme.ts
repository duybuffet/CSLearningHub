import { useEffect, useState } from 'react';

export type ColorScheme = 'light' | 'dark';

// Light by default (like the reference design); dark only when the reader picks it.
// The choice lives on <html data-theme> (set before first paint in index.html) and in localStorage.
const STORAGE_KEY = 'theme';
const EVENT = 'themechange';
const THEME_COLOR: Record<ColorScheme, string> = { light: '#f4ebe0', dark: '#211e1a' };

function current(): ColorScheme {
  return typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function apply(scheme: ColorScheme) {
  document.documentElement.dataset.theme = scheme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[scheme]);
  try {
    localStorage.setItem(STORAGE_KEY, scheme);
  } catch {
    // private mode / storage blocked: the choice just won't persist
  }
  window.dispatchEvent(new Event(EVENT));
}

// Current scheme, live-updated (also for things CSS can't theme, like Mermaid SVGs).
export function useColorScheme(): [ColorScheme, () => void] {
  const [scheme, setScheme] = useState<ColorScheme>(current);
  useEffect(() => {
    const onChange = () => setScheme(current());
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);
  return [scheme, () => apply(scheme === 'dark' ? 'light' : 'dark')];
}
