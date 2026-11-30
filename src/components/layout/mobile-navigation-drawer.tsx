import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useProgressStore } from '@/store/progress-store-with-persist';
import { SidebarNavigationTree } from './sidebar-navigation-tree';
import { useT } from '@/lib/ui-strings';
import { X } from 'lucide-react';

export function MobileNavigationDrawer() {
  const sidebarOpen = useProgressStore((s) => s.sidebarOpen);
  const toggleSidebar = useProgressStore((s) => s.toggleSidebar);
  const { t } = useT();

  // Close after navigating (a chapter was picked) — not on every tap inside,
  // so parts can be expanded without the drawer closing.
  const { pathname } = useLocation();
  useEffect(() => {
    toggleSidebar(false);
  }, [pathname, toggleSidebar]);

  // Escape closes the drawer
  useEffect(() => {
    if (!sidebarOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && toggleSidebar(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sidebarOpen, toggleSidebar]);

  // Lock body scroll when open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/40 md:hidden"
            aria-hidden="true"
            onClick={() => toggleSidebar(false)}
          />

          {/* Drawer panel */}
          <motion.aside
            key="drawer"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-y-0 left-0 z-50 w-80 max-w-[86vw] bg-bg-primary border-r border-edge md:hidden"
            aria-label="Navigation"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => toggleSidebar(false)}
              className="btn absolute right-3 top-3.5 p-1.5"
              aria-label={t('closeContents')}
            >
<X size={18} aria-hidden="true" />
            </button>

            {/* Same nav tree as the desktop sidebar */}
            <div
              className="h-full overflow-hidden"
              // Tapping the chapter you're already on doesn't change the route
              onClick={(e) => (e.target as Element).closest('a') && toggleSidebar(false)}
            >
              <SidebarNavigationTree />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
