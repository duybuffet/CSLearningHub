import { useEffect } from 'react';
import { Link, Outlet, ScrollRestoration } from 'react-router-dom';
import { useMobileDrawer } from '@/store/mobile-drawer-store';
import { useT } from '@/lib/ui-strings';
import { LanguageSwitch } from '@/components/ui/language-switch';
import { ThemeToggleButton } from '@/components/ui/theme-toggle-button';
import { SearchTriggerButton } from '@/components/search/search-trigger-button';
import { SearchCommandPalette } from '@/components/search/search-command-palette';
import { SidebarNavigationTree } from './sidebar-navigation-tree';
import { MobileNavigationDrawer } from './mobile-navigation-drawer';
import { LearnInterviewAreaSwitch } from './learn-interview-area-switch';
import { useDesktopSidebar } from '@/store/desktop-sidebar-store';
import { Menu, PanelLeftOpen } from 'lucide-react';

export function AppLayoutShell() {
  const toggleSidebar = useMobileDrawer((s) => s.toggleSidebar);
  const { collapsed, toggleCollapsed } = useDesktopSidebar();
  const { lang, t } = useT();

  // Keep <html lang> in sync for screen readers, hyphenation and fonts
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar — fixed, hidden on mobile; can be hidden on desktop to widen the page */}
      {collapsed ? (
        <button
          onClick={toggleCollapsed}
          className="ctl fixed left-3 top-3 z-30 hidden px-2 md:inline-flex"
          aria-label={t('showSidebar')}
          title={t('showSidebar')}
        >
          <PanelLeftOpen size={17} aria-hidden="true" />
        </button>
      ) : (
        <aside className="fixed inset-y-0 left-0 hidden w-80 md:flex md:flex-col">
          <SidebarNavigationTree />
        </aside>
      )}

      <SearchCommandPalette />

      {/* Mobile drawer overlay */}
      <MobileNavigationDrawer />

      {/* Main content area */}
      <div className={`flex min-w-0 flex-1 flex-col ${collapsed ? 'md:pl-14' : 'md:pl-80'}`}>
        {/* Mobile top bar */}
        <header className="sticky top-0 z-30 flex min-w-0 flex-wrap items-center gap-2 border-b border-border-subtle bg-bg-primary/90 px-3 py-2 backdrop-blur-md md:hidden">
          <button
            onClick={() => toggleSidebar()}
            className="btn p-2"
            aria-label={t('openContents')}
          >
            <Menu size={18} aria-hidden="true" />
          </button>
          <Link to="/" className="min-w-0 flex-1 truncate font-serif text-[16px] font-bold text-text-primary">
            CS Learning <span className="marker-underline">Hub</span>
          </Link>
          <div className="flex items-center gap-2">
            <SearchTriggerButton compact />
            <LanguageSwitch />
            <ThemeToggleButton />
          </div>
          {/* Own row: next to the title it pushes the header past a 375px viewport */}
          <div className="order-last flex basis-full justify-center">
            <LearnInterviewAreaSwitch compact />
          </div>
        </header>

        {/* Page content */}
        <main className="sheet mx-2 mb-3 mt-2 min-w-0 flex-1 px-4 py-6 sm:px-8 md:mb-3.5 md:ml-0.5 md:mr-3 md:mt-3 lg:px-14 lg:py-10">
          <Outlet />
        </main>
        {/* New page → start at top; back/forward → restore previous position */}
        <ScrollRestoration />
      </div>
    </div>
  );
}
