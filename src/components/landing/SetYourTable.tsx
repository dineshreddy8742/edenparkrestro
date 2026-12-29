import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DishPhoto, RollTitle } from './shared';
import { useTable } from './TableContext';
import { bookingLink, orderTotal, rupees } from './tableMenu';

/** Spread n plates over the table: one ring, with some moved to the middle once it fills up. */
const seat = (i: number, n: number) => {
  const inner = n === 1 ? 1 : n > 9 ? 3 : n > 6 ? 1 : 0;
  const outer = n - inner;
  const R = 32;
  const outerSize = Math.min(27, 2 * R * Math.sin(Math.PI / Math.max(outer, 2)) * 0.94);
  if (i < inner) {
    if (inner === 1) return { x: 50, y: 50, size: n === 1 ? 38 : 27 };
    const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + 11 * Math.cos(a), y: 50 + 11 * Math.sin(a), size: 17 };
  }
  const a = ((i - inner) / outer) * Math.PI * 2 - Math.PI / 2;
  return { x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a), size: outerSize };
};

/** The guest's plates laid on a round table, with the bill. Dishes are added from the menu above it. */
export const SetYourTable: React.FC = () => {
  const { lines, add, clear } = useTable();
  const reduced = useReducedMotion();
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = orderTotal(lines);

  return (
    <section id="table" className="scroll-mt-28 bg-[#F3E4C0] px-5 py-16 text-[#241E19] sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-[1160px] items-center gap-14 lg:grid-cols-2">
        {/* ---------- The table ---------- */}
        <div>
          <div className="relative mx-auto aspect-square w-full max-w-[460px] rounded-full bg-[radial-gradient(circle_at_40%_35%,#EBCFA6,#D9B384)] shadow-[0_0_0_16px_#4A2415,0_0_0_18px_#7A4527,0_36px_60px_rgba(74,36,21,0.35)] max-lg:max-w-[340px]">
            <div className="absolute inset-[4%] rounded-full border border-[#7A4527]/25" />
            {lines.length === 0 && (
              <div className="absolute inset-0 grid place-items-center">
                {[0, 1, 2, 3, 4].map((i) => {
                  const s = seat(i, 5);
                  return (
                    <span
                      key={i}
                      className="absolute rounded-full border-2 border-dashed border-[#7A4527]/40"
                      style={{ width: `${s.size}%`, height: `${s.size}%`, left: `${s.x - s.size / 2}%`, top: `${s.y - s.size / 2}%` }}
                    />
                  );
                })}
                <p className="w-1/3 text-center text-sm font-semibold leading-snug text-[#5A2E18]">Tap + on any dish to lay it here</p>
              </div>
            )}
            <AnimatePresence>
              {lines.map((line, i) => {
                const s = seat(i, lines.length);
                const place = { left: `${s.x - s.size / 2}%`, top: `${s.y - s.size / 2}%`, width: `${s.size}%`, height: `${s.size}%` };
                return (
                  <motion.button
                    key={line.dish.item.id}
                    type="button"
                    onClick={() => add({ [line.dish.item.id]: -1 })}
                    title={`Take away one ${line.dish.item.name}`}
                    aria-label={`Take away one ${line.dish.item.name}`}
                    className="absolute rounded-full bg-[#FFFDF6] p-[1.2%] shadow-[0_0_0_2px_#3A2413,0_10px_18px_rgba(60,30,10,0.4)]"
                    initial={reduced ? false : { ...place, scale: 1.9, y: -90, opacity: 0, rotate: -40 }}
                    animate={{ ...place, scale: 1, y: 0, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0, opacity: 0, transition: { duration: 0.2 } }}
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 19 }}
                  >
                    <DishPhoto dish={line.dish} className="h-full w-full" />
                    {line.qty > 1 && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#1A1613] px-2 py-0.5 text-[11px] font-bold text-white">×{line.qty}</span>
                    )}
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        <div>
          <RollTitle lines={['Set your', 'own table']} className="text-6xl text-[#A32A14] sm:text-7xl lg:text-[5.2rem]" />
          <p className="mt-3 max-w-md text-[#5B4F43]">Pick dishes before you arrive. See the total as you go, then send it to us on WhatsApp.</p>

        {/* ---------- The bill ---------- */}
        <aside className="mt-8 max-w-md" aria-label="Your table">
          <div className="overflow-hidden rounded-3xl bg-[#FFFBF0] shadow-[0_24px_50px_rgba(74,36,21,0.18)]">
            <div className="flex items-end justify-between bg-[#A32A14] px-5 pb-4 pt-5 text-[#FFF8E8]">
              <div>
                <p className="text-xs font-semibold text-white/80">{count} {count === 1 ? 'plate' : 'plates'}</p>
                <h3 className="font-poster text-3xl font-normal uppercase leading-none">Your table</h3>
              </div>
              {count > 0 && <button onClick={clear} className="py-1 text-xs font-semibold underline underline-offset-4">Clear</button>}
            </div>
            <div className="max-h-64 overflow-y-auto px-5 py-2">
              {lines.length === 0 && <p className="py-6 text-sm text-[#6B5E50]">Nothing here yet. Add a biryani to get started.</p>}
              <AnimatePresence initial={false}>
                {lines.map((l) => (
                  <motion.div
                    key={l.dish.item.id}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex justify-between gap-3 border-b border-dashed border-[#DCC99C] py-2.5 text-sm">
                      <span><span className="font-bold tabular-nums">{l.qty} ×</span> {l.dish.item.name}</span>
                      <span className="font-bold tabular-nums">{rupees(l.qty * l.dish.item.price)}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="px-5 pb-5 pt-2">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-[#6B5E50]">Total before tax</span>
                <motion.span key={total} initial={reduced ? false : { scale: 1.25 }} animate={{ scale: 1 }} className="font-poster text-4xl text-[#A32A14]" aria-live="polite">
                  {rupees(total)}
                </motion.span>
              </div>
              <a
                href={bookingLink(lines)}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex w-full items-center justify-between rounded-full bg-[#F7B52C] py-2 pl-5 pr-2 text-sm font-bold text-[#1A1613] transition-transform hover:scale-[1.02] active:scale-95"
              >
                Book on WhatsApp
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#A32A14] text-white"><ArrowRight className="h-4 w-4" /></span>
              </a>
            </div>
          </div>
        </aside>
        </div>
      </div>
    </section>
  );
};
