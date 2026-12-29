import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRINTED_PAGES, PrintedPage } from './printedMenu';
import { RollTitle, VegMark } from './shared';

/** First page of each chapter. Book pages: 0 is the cover, 1 the welcome page, then PRINTED_PAGES. */
const CHAPTERS = PRINTED_PAGES.flatMap((p, i) =>
  p.groups.length > 0 && PRINTED_PAGES[i - 1]?.chapter !== p.chapter ? [{ title: p.chapter, telugu: p.telugu, index: i }] : []);

const useWide = () => {
  const q = '(min-width: 768px)';
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const f = () => setWide(mq.matches);
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);
  return wide;
};

export const MenuBook: React.FC = () => {
  const { setIsMenuOriginalOpen } = useStore();
  const reduced = useReducedMotion();
  const wide = useWide();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.55 });
  const [turned, setTurned] = useState(0);
  const touchX = useRef<number | null>(null);

  // The cover opens by itself the first time the book is on screen.
  useEffect(() => {
    if (!seen) return;
    const t = setTimeout(() => setTurned((n) => Math.max(n, 1)), 500);
    return () => clearTimeout(t);
  }, [seen]);

  const { leaves, last } = useMemo(() => {
    // On a phone the photo-only pages are left out.
    const inside = wide ? PRINTED_PAGES : PRINTED_PAGES.filter((p) => p.groups.length > 0);
    const turnsTo = (page: PrintedPage) => {
      const at = inside.indexOf(page) + 2;
      return wide ? Math.ceil(at / 2) : at;
    };

    const cover = (
      <div className="flex h-full flex-col items-center justify-center rounded-r-xl bg-[radial-gradient(circle_at_50%_40%,#1B5A40,#0B2C1F)] p-4 text-center text-white">
        <div className="absolute inset-4 rounded-lg border border-[#C5A059]/70" />
        <img src="/assets/images/logo-small.webp" alt="The Eden Park logo" className="h-28 w-28 rounded-full object-cover ring-2 ring-[#C5A059] sm:h-36 sm:w-36" />
        <p className="mt-6 font-poster text-4xl uppercase">The Eden <span className="text-[#F7B52C]">Park</span></p>
        <p className="mt-1 font-poster text-2xl italic text-[#F7B52C]">The menu</p>
        <p className="mt-6 text-sm text-white/80">Tap to open</p>
      </div>
    );

    const welcome = (
      <div className="flex h-full flex-col px-5 py-4 sm:px-7 sm:py-6">
        <p lang="te" className="font-telugu text-xl leading-normal text-[#A32A14]">స్వాగతం</p>
        <h3 className="font-poster text-3xl font-normal uppercase leading-tight">Our <span className="text-[#B07A10]">full menu</span></h3>
        <p className="mt-1 text-[13px] text-[#5B4F43]">Tap a chapter to go straight to it.</p>
        <ol className="mt-2 flex flex-1 flex-col">
          {CHAPTERS.map((c) => (
            <li key={c.title} className="flex flex-1 border-b border-[#DCC99C] last:border-0">
              <button onClick={(e) => { e.stopPropagation(); setTurned(turnsTo(PRINTED_PAGES[c.index])); }} className="flex w-full items-center justify-between text-left text-sm font-semibold hover:text-[#A32A14]">
                <span>{c.title}</span><span lang="te" className="font-telugu font-normal text-[#A32A14]">{c.telugu}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    );

    const list = (p: PrintedPage) => (
      <div className="flex h-full flex-col px-5 py-4 sm:px-7 sm:py-6">
        <div className="flex items-baseline justify-between gap-3 border-b-2 border-[#A32A14] pb-1">
          <h3 className="whitespace-nowrap font-poster text-xl font-normal uppercase sm:text-2xl">{p.chapter}</h3>
          <span lang="te" className="font-telugu leading-normal text-[#A32A14]">{p.telugu}</span>
        </div>
        {p.img && <img src={p.img} alt={p.chapter} loading="lazy" className="mt-3 min-h-0 w-full flex-1 basis-0 rounded-lg object-cover" />}
        <div className={`flex flex-col ${p.img ? '' : 'min-h-0 flex-1'}`}>
          {p.groups.map((g) => (
            <div key={g.name} className="flex flex-col pt-2" style={p.img ? undefined : { flex: `${g.items.length + 1} 1 0%` }}>
              <h4 className="flex items-center gap-2 font-poster text-base font-normal uppercase leading-tight tracking-wide text-[#12442F]">{g.name} <VegMark veg={g.veg} /></h4>
              <ul className={`flex flex-1 flex-col justify-evenly ${p.img ? 'gap-1 pt-1' : ''}`}>
                {g.items.map(([name, price]) => (
                  <li key={name} className="flex items-baseline gap-2 text-sm leading-tight">
                    <span className="font-semibold">{name}</span>
                    <span className="min-w-3 flex-1 border-b border-dotted border-[#A08A5E]" />
                    <span className="font-poster text-base leading-tight">₹{price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );

    const photo = (p: PrintedPage) => (
      <div className="relative h-full text-white">
        <img src={p.img} alt={p.chapter} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-7">
          <p lang="te" className="font-telugu text-2xl leading-normal text-[#F7B52C]">{p.telugu}</p>
          <p className="font-poster text-4xl uppercase leading-tight">{p.chapter}</p>
        </div>
      </div>
    );

    const thanks = (
      <div className="flex h-full flex-col items-center justify-center p-8 text-center">
        <p lang="te" className="font-telugu text-4xl leading-normal text-[#A32A14]">ధన్యవాదాలు</p>
        <h3 className="mt-1 font-poster text-4xl font-normal uppercase leading-tight">Thank you</h3>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#5B4F43]">Pick your dishes on the menu page and send them to us on WhatsApp.</p>
        <a href="/menu" onClick={(e) => e.stopPropagation()} className="mt-6 rounded-full bg-[#A32A14] px-6 py-3 text-sm font-bold text-white hover:bg-[#86200E]">Choose your dishes</a>
        <button onClick={(e) => { e.stopPropagation(); setIsMenuOriginalOpen(true); }} className="mt-3 rounded-full border-2 border-[#12442F] px-6 py-2.5 text-sm font-bold text-[#12442F] hover:bg-[#12442F] hover:text-white">Printed menu cards</button>
      </div>
    );

    const pages = [cover, welcome, ...inside.map((p) => (p.groups.length > 0 ? list(p) : photo(p)))];
    // Narrow: one page at a time. Wide: two pages per leaf, front and back.
    if (!wide) return { leaves: pages.map((front) => ({ front, back: null as React.ReactNode })), last: thanks };
    const out: { front: React.ReactNode; back: React.ReactNode }[] = [];
    for (let i = 0; i < pages.length; i += 2) out.push({ front: pages[i], back: pages[i + 1] });
    return { leaves: out, last: thanks };
  }, [wide, setIsMenuOriginalOpen]);

  const max = leaves.length;
  const at = Math.min(turned, max);
  const go = (n: number) => setTurned(Math.max(0, Math.min(max, n)));

  return (
    <section className="relative overflow-hidden bg-[#F3E4C0] py-16 text-[#241E19] lg:py-24" aria-label="Menu book">
      <span lang="te" aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-telugu text-[42vw] leading-none text-[#A32A14]/[0.05]">రుచి</span>
      <RollTitle lines={[<>Open the <span className="text-[#B07A10]">book</span></>]} className="relative px-5 text-center text-5xl text-[#A32A14] sm:text-7xl" />

      <div
        ref={ref}
        className="menu-book relative mx-auto mt-10"
        tabIndex={0}
        role="group"
        aria-label={`Menu book, page ${at + 1} of ${max + 1}. Use the arrow keys to turn pages.`}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(at + 1); if (e.key === 'ArrowLeft') go(at - 1); }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) go(at + (dx < 0 ? 1 : -1));
        }}
      >
        {/* Closed book sits centred, then slides over as the cover opens */}
        <motion.div className="absolute inset-0" animate={{ x: wide && at === 0 ? '-25%' : '0%' }} transition={{ duration: reduced ? 0 : 1, ease: [0.4, 0, 0.2, 1] }}>
          <div className="book-page book-paper" style={{ zIndex: 0 }} aria-hidden={at !== max}>{last}</div>
          {leaves.map((leaf, i) => {
            const isTurned = i < at;
            const frontShown = i === at;
            const backShown = wide && i === at - 1;
            return (
              <motion.div
                key={`${wide}-${i}`}
                className="book-page book-leaf"
                initial={false}
                animate={{ rotateY: isTurned ? -180 : 0, zIndex: isTurned ? i + 1 : max - i + 1 }}
                transition={reduced ? { duration: 0 } : { rotateY: { duration: 1, ease: [0.4, 0, 0.2, 1] }, zIndex: { delay: 0.5, duration: 0 } }}
              >
                <div onClick={() => go(i + 1)} aria-hidden={!frontShown} {...(!frontShown ? { inert: '' as unknown as boolean } : {})} className="book-face book-paper cursor-pointer">{leaf.front}</div>
                <div onClick={() => go(i)} aria-hidden={!backShown} {...(!backShown ? { inert: '' as unknown as boolean } : {})} className="book-face book-back book-paper cursor-pointer">{leaf.back}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <div className="relative mt-8 flex items-center justify-center gap-5">
        <button onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous page" className="hero-round border-2 border-[#12442F] text-[#12442F] hover:bg-[#12442F] hover:text-white disabled:opacity-30"><ArrowLeft className="h-4 w-4" /></button>
        <span className="min-w-14 text-center text-sm font-bold tabular-nums">{at + 1} / {max + 1}</span>
        <button onClick={() => go(at + 1)} disabled={at === max} aria-label="Next page" className="hero-round bg-[#12442F] text-white hover:bg-[#0B2C1F] disabled:opacity-30"><ArrowRight className="h-4 w-4" /></button>
        <button onClick={() => go(1)} disabled={at <= 1} className="rounded-full px-3 py-2.5 text-sm font-bold text-[#A32A14] underline underline-offset-4 disabled:opacity-30">Contents</button>
      </div>
    </section>
  );
};
