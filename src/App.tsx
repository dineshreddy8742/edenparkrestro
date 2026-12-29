import React, { useState, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { StoreProvider } from "./context/StoreContext";
import { LandingNavbar } from "./components/landing/LandingNavbar";
import { LandingPage } from "./components/landing/LandingPage";
import { LandingTicker } from "./components/landing/LandingTicker";
import { MenuPage } from "./pages/MenuPage";
import { TurfPage } from "./pages/TurfPage";
import { TableProvider } from "./components/landing/TableContext";
import { PageCurtain } from "./components/landing/PageCurtain";
import { SiteFooter } from "./components/landing/SiteFooter";
import { OriginalMenuModal } from "./components/OriginalMenuModal";

type Page = 'home' | 'menu' | 'turf';

const pageFromUrl = (): Page => {
  const hash = window.location.hash.toLowerCase();
  return hash.includes('menu') || hash === '#table' ? 'menu' : hash.includes('turf') ? 'turf' : 'home';
};

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(pageFromUrl);

  const shownPage = useRef<Page | null>(null);

  // The address bar decides what is shown: a page (#menu, #turf) or a section of one (#rooms, #table, #menu-biryanis...).
  useEffect(() => {
    let hold = 0;
    const show = () => {
      const hash = window.location.hash.toLowerCase();
      const page = pageFromUrl();
      const arriving = shownPage.current !== page;
      const leaving = arriving && shownPage.current !== null;
      shownPage.current = page;
      // Draw the new page now, so its sections exist before we scroll to one.
      flushSync(() => setCurrentPage(page));

      const section = /^#[\w-]+$/.test(hash) && hash !== '#home' ? document.querySelector(hash) : null;
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior: ScrollBehavior = arriving || calm ? 'instant' : 'smooth';
      const go = () => {
        if (section) section.scrollIntoView({ behavior, block: 'start' });
        else window.scrollTo({ top: 0, behavior });
      };
      go();

      // A smooth scroll still running from the old page would drag the new one away,
      // so hold the position briefly while the page curtain covers the screen.
      cancelAnimationFrame(hold);
      if (!leaving) return;
      const until = performance.now() + 400;
      const keep = () => {
        if (performance.now() > until) return; // a late frame must not undo the visitor's own scrolling
        go();
        hold = requestAnimationFrame(keep);
      };
      hold = requestAnimationFrame(keep);
    };

    // Deferred: flushSync may not run while React is still mounting.
    const first = setTimeout(show);
    window.addEventListener('hashchange', show);
    const release = () => cancelAnimationFrame(hold);
    const inputs = ['wheel', 'touchstart', 'keydown'] as const;
    inputs.forEach((e) => window.addEventListener(e, release, { passive: true }));
    return () => {
      inputs.forEach((e) => window.removeEventListener(e, release));
      clearTimeout(first);
      cancelAnimationFrame(hold);
      window.removeEventListener('hashchange', show);
    };
  }, []);

  const navigateTo = (page: Page, targetHash?: string) => {
    const hash = targetHash || `#${page}`;
    if (window.location.hash === hash) window.dispatchEvent(new HashChangeEvent('hashchange'));
    else window.location.hash = hash;
  };

  return (
    <div className="min-h-screen bg-leela-bg text-leela-espresso flex flex-col font-sans selection:bg-gold-200 selection:text-leela-espresso">
      <PageCurtain page={currentPage} />
      <LandingNavbar page={currentPage} onNavigate={navigateTo} />
      
      <main className="flex-1">
        {currentPage === 'menu' && (
          <MenuPage />
        )}

        {currentPage === 'turf' && (
          <TurfPage />
        )}

        {currentPage === 'home' && <LandingPage />}
      </main>

      <SiteFooter />
      <LandingTicker />
      <OriginalMenuModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <TableProvider>
        <AppContent />
      </TableProvider>
    </StoreProvider>
  );
};

export default App;
