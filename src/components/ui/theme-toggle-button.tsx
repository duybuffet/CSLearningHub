import { Moon, Sun } from 'lucide-react';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useT } from '@/lib/ui-strings';

// Moon/sun button that switches between the light (default) and dark theme.
export function ThemeToggleButton() {
  const [scheme, toggle] = useColorScheme();
  const { t } = useT();
  const label = scheme === 'dark' ? t('lightMode') : t('darkMode');
  return (
    <button type="button" onClick={toggle} className="ctl w-[34px]" aria-label={label} title={label}>
      {scheme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
    </button>
  );
}
