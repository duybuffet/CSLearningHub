import { Search } from 'lucide-react';
import { useSearchPalette } from '@/store/search-palette-store';
import { useT } from '@/lib/ui-strings';

const IS_MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

// "Search lessons & concepts… ⌘K" box that opens the search palette; `compact` is the icon-only phone version.
export function SearchTriggerButton({ compact = false }: { compact?: boolean }) {
  const setOpen = useSearchPalette((s) => s.setOpen);
  const { t } = useT();

  if (compact) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="ctl w-[34px]" aria-label={t('search')} title={t('search')}>
        <Search size={17} aria-hidden="true" />
      </button>
    );
  }
  return (
    <button type="button" onClick={() => setOpen(true)} className="ctl w-full !justify-start gap-2.5 pl-3 pr-[7px] font-sans">
      <Search size={17} className="shrink-0" aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate text-left text-[13px] text-text-muted">{t('searchPlaceholder')}</span>
      <kbd className="shrink-0 rounded-[5px] border border-border-subtle bg-bg-panel px-1.5 py-0.5 text-[10.5px] font-semibold text-text-muted">
        {IS_MAC ? '⌘K' : 'Ctrl K'}
      </kbd>
    </button>
  );
}
