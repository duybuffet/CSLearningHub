import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useProgressStore } from '@/store/progress-store-with-persist';
import { useT } from '@/lib/ui-strings';
import type { Lang } from '@/types/content-schema-types';

const OPTIONS: { lang: Lang; label: string; name: string }[] = [
  { lang: 'en', label: 'EN', name: 'English' },
  { lang: 'vi', label: 'VI', name: 'Tiếng Việt' },
];

// Globe + code button that opens a small language menu. The choice is persisted with reading progress.
export function LanguageSwitch() {
  const setLang = useProgressStore((s) => s.setLang);
  const { lang, t } = useT();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = OPTIONS.find((o) => o.lang === lang) ?? OPTIONS[0];

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative shrink-0 font-sans">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t('language')}
        className="ctl pl-[11px] pr-[9px] text-[12.5px] font-bold"
      >
        <Globe size={17} aria-hidden="true" />
        {current.label}
        <ChevronDown size={14} className={`text-text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+10px)] z-50 w-52 rounded-[14px] border-[1.5px] border-edge bg-bg-card p-2.5 shadow-[3px_4px_0_rgb(var(--drop))]"
        >
          <p className="mx-1.5 mb-2 border-b border-border-subtle pb-2 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-text-muted">
            {t('language')}
          </p>
          {OPTIONS.map((o) => {
            const active = o.lang === lang;
            return (
              <button
                key={o.lang}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                lang={o.lang}
                onClick={() => {
                  setLang(o.lang);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-[9px] px-2 py-1.5 text-left hover:bg-bg-panel"
              >
                <span
                  className={`grid h-[30px] w-[30px] place-items-center rounded-[7px] border-[1.3px] text-[11px] font-extrabold ${
                    active ? 'border-edge bg-active text-text-primary' : 'border-text-secondary bg-bg-card text-text-secondary'
                  }`}
                >
                  {o.label}
                </span>
                <span className={`text-[13px] ${active ? 'font-bold text-text-primary' : 'text-text-secondary'}`}>{o.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
