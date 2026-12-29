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
import { InfoPage, NotFoundPage } from "./pages/InfoPage";
import { PAGES, Page, SITE, fromOldHash, pageFromPath } from "./seo/site";
import { OriginalMenuModal } from "./components/OriginalMenuModal";

const AppContent: React.FC<{ page: Page }> = ({ page: firstPage }) => {
  const [currentPage, setCurrentPage] = useState<Page>(firstPage);

  const shownPage = useRef<Page | null>(null);

  // The address bar decides what is shown: a page (/menu, /turf) and maybe a section of it (/#rooms, /menu#table).
  useEffect(() => {
    let hold = 0;
    const show = () => {
      const hash = window.location.hash.toLowerCase();
      const old = window.location.pathname === '/' ? fromOldHash(hash) : null;
      if (old) {
        window.history.replaceState(null, '', old);
        return show();
      }
      const page = pageFromPath(window.location.pathname);
      const arriving = shownPage.current !== page;
      const leaving = arriving && shownPage.current !== null;
      shownPage.current = page;
      // Draw the new page now, so its sections exist before we scroll to one.
      flushSync(() => setCurrentPage(page));

      const section = /^#[\w-]+$/.test(hash) ? document.querySelector(hash) : null;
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
    window.addEventListener('popstate', show);
    // Links inside the site change the page without a full reload.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a[href^="/"]') as HTMLAnchorElement | null;
      if (!link || link.target || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (pageFromPath(link.pathname) === 'notFound') return;
      e.preventDefault();
      if (link.href !== window.location.href) window.history.pushState(null, '', link.href);
      show();
    };
    document.addEventListener('click', onClick, true);
    window.history.scrollRestoration = 'manual';
    const release = () => cancelAnimationFrame(hold);
    const inputs = ['wheel', 'touchstart', 'keydown'] as const;
    inputs.forEach((e) => window.addEventListener(e, release, { passive: true }));
    return () => {
      inputs.forEach((e) => window.removeEventListener(e, release));
      clearTimeout(first);
      cancelAnimationFrame(hold);
      window.removeEventListener('popstate', show);
      document.removeEventListener('click', onClick, true);
    };
  }, []);

  // Same title, description and canonical link as the ready-made HTML of the page.
  useEffect(() => {
    const { title, description, path } = PAGES[currentPage];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE + path);
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-leela-bg text-leela-espresso flex flex-col font-sans selection:bg-gold-200 selection:text-leela-espresso">
      <PageCurtain page={currentPage} />
      <LandingNavbar page={currentPage} />
      
      <main className="flex-1">
        {currentPage === 'menu' && (
          <MenuPage />
        )}

        {currentPage === 'turf' && (
          <TurfPage />
        )}

        {currentPage === 'home' && <LandingPage />}

        {(currentPage === 'biryani' || currentPage === 'veg' || currentPage === 'highway' || currentPage === 'contact') && (
          <InfoPage key={currentPage} page={currentPage} />
        )}

        {currentPage === 'notFound' && <NotFoundPage />}
      </main>

      <SiteFooter />
      <LandingTicker />
      <OriginalMenuModal />
    </div>
  );
};

export const App: React.FC<{ page: Page }> = ({ page }) => {
  return (
    <StoreProvider>
      <TableProvider>
        <AppContent page={page} />
      </TableProvider>
    </StoreProvider>
  );
};

export default App;
