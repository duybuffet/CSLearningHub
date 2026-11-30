import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CornerDownLeft, FileText, Hash, Search } from 'lucide-react';
import type { SearchEntry } from '@/types/search-index-types';
import { loadSearchIndex, searchChapters } from '@/lib/search-index-query';
import { useSearchPalette } from '@/store/search-palette-store';
import { useT } from '@/lib/ui-strings';

// ⌘K / Ctrl+K palette: type, arrow through results, Enter to open the chapter (at the matching section).
export function SearchCommandPalette() {
  const { open, setOpen } = useSearchPalette();
  const { lang, t } = useT();
  const navigate = useNavigate();
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Global shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!useSearchPalette.getState().open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(0);
    loadSearchIndex().then(setIndex).catch(() => setIndex([]));
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  const results = useMemo(() => (index ? searchChapters(index, query, lang) : []), [index, query, lang]);
  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!open) return null;

  const go = (href: string) => {
    setOpen(false);
    navigate(href);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setOpen(false);
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter' && results[active]) go(results[active].href);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/30 px-3 pt-[12vh]" onMouseDown={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t('search')}
        className="w-full max-w-xl overflow-hidden rounded-[14px] border-[1.5px] border-edge bg-bg-card font-sans shadow-[3px_4px_0_rgb(var(--drop)),0_30px_60px_-28px_rgb(60_40_20/0.55)]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-border-subtle px-4">
          <Search size={18} className="shrink-0 text-text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={t('searchPlaceholder')}
            aria-label={t('search')}
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `search-r${active}` : undefined}
            className="h-12 min-w-0 flex-1 bg-transparent text-[15px] text-text-primary outline-none focus-visible:outline-none placeholder:text-text-muted"
          />
          <kbd className="shrink-0 rounded-[5px] border border-border-subtle bg-bg-panel px-1.5 py-0.5 text-[10.5px] font-semibold text-text-muted">Esc</kbd>
        </div>

        {query.trim() === '' ? (
          <p className="px-4 py-5 text-[13px] text-text-muted">{t('searchHint')}</p>
        ) : results.length === 0 ? (
          <p className="px-4 py-5 text-[13px] text-text-muted">{index ? t('searchNoResults', { q: query.trim() }) : '…'}</p>
        ) : (
          <ul id="search-results" ref={listRef} role="listbox" className="max-h-[55vh] overflow-y-auto p-2">
            {results.map((r, i) => (
              <li
                key={r.href}
                id={`search-r${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => go(r.href)}
                className={`flex cursor-pointer items-center gap-3 rounded-[9px] border px-3 py-2 ${
                  i === active ? 'border-edge bg-active' : 'border-transparent'
                }`}
              >
                {r.detail ? (
                  <Hash size={15} className="shrink-0 text-text-muted" aria-hidden="true" />
                ) : (
                  <FileText size={15} className="shrink-0 text-text-muted" aria-hidden="true" />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] text-text-primary">
                    <span className="mr-2 tabular-nums text-text-muted">{r.chapter.number}</span>
                    {r.title}
                  </span>
                  {r.detail && <span className="block truncate text-[12px] text-text-secondary">{r.detail}</span>}
                </span>
                {i === active && <CornerDownLeft size={14} className="shrink-0 text-text-muted" aria-hidden="true" />}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
