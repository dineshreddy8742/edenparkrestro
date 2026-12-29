import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PAGES, Page } from '../../seo/site';
import { EASE } from './shared';


/** Coloured sheet that lifts off the screen when the page changes. */
export const PageCurtain: React.FC<{ page: Page }> = ({ page }) => {
  const reduced = useReducedMotion();
  const previous = useRef(page);
  const [shown, setShown] = useState<{ page: Page; n: number } | null>(null);

  useEffect(() => {
    if (previous.current === page) return;
    previous.current = page;
    if (!reduced) setShown((s) => ({ page, n: (s?.n ?? 0) + 1 }));
  }, [page, reduced]);

  if (!shown) return null;
  return (
    <motion.div
      key={shown.n}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] grid place-items-center text-[#FFF8E8]"
      style={{ backgroundColor: PAGES[shown.page].color }}
      initial={{ y: 0 }}
      animate={{ y: '-101%' }}
      transition={{ duration: 0.75, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => setShown(null)}
    >
      <span className="overflow-hidden">
        <motion.span className="block font-poster text-6xl uppercase leading-[1.15] sm:text-8xl" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
          {PAGES[shown.page].name}
        </motion.span>
      </span>
    </motion.div>
  );
};
