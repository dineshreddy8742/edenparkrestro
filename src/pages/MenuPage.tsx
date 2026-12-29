import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, Flame, Minus, Plus, Search, X } from 'lucide-react';
import { DishDetailModal } from '../components/DishDetailModal';
import { DishPhoto, EASE, RollTitle, VegMark } from '../components/landing/shared';
import { SetYourTable } from '../components/landing/SetYourTable';
import { useTable } from '../components/landing/TableContext';
import { TableDish, bookingLink, orderTotal, rupees } from '../components/landing/tableMenu';
import { useStore } from '../context/StoreContext';
import { MENU_CATEGORIES } from '../data/menuData';
import { MenuItem } from '../types';

type Kitchen = 'all' | 'veg' | 'non-veg';
type Pick = 'specials' | 'best' | 'budget' | 'hot';
type Sort = 'menu' | 'low' | 'high' | 'hot';

const PICKS: { id: Pick; label: string; test: (m: MenuItem) => boolean }[] = [
  { id: 'specials', label: "Chef's specials", test: (m) => !!m.isChefSpecial },
  { id: 'best', label: 'Bestsellers', test: (m) => !!m.isBestseller },
  { id: 'budget', label: 'Under ₹200', test: (m) => m.price < 200 },
  { id: 'hot', label: 'Spicy', test: (m) => m.spiceLevel >= 2 },
];
const SORTS: Record<Sort, ((a: MenuItem, b: MenuItem) => number) | null> = {
  menu: null,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  hot: (a, b) => b.spiceLevel - a.spiceLevel,
};
const slug = (c: string) => `menu-${c.toLowerCase().replace(/[^a-z]+/g, '-')}`;

const Heat: React.FC<{ level: number }> = ({ level }) => level < 2 ? null : (
  <span className="inline-flex shrink-0" role="img" aria-label={level === 3 ? 'Very hot' : 'Spicy'}>
    {Array.from({ length: level - 1 }, (_, i) => <Flame key={i} className="h-3.5 w-3.5 fill-[#D2401F] text-[#D2401F]" />)}
  </span>
);

const AddControl: React.FC<{ item: MenuItem; qty: number; onAdd: (n: number) => void }> = ({ item, qty, onAdd }) => qty > 0 ? (
  <div className="flex shrink-0 items-center rounded-full bg-[#12442F] text-white">
    <button onClick={() => onAdd(-1)} aria-label={`Remove one ${item.name}`} className="grid h-10 w-9 place-items-center"><Minus className="h-4 w-4" /></button>
    <span className="w-4 text-center text-sm font-bold tabular-nums">{qty}</span>
    <button onClick={() => onAdd(1)} aria-label={`Add one more ${item.name}`} className="grid h-10 w-9 place-items-center"><Plus className="h-4 w-4" /></button>
  </div>
) : (
  <button onClick={() => onAdd(1)} aria-label={`Add ${item.name}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-[#A32A14] text-[#A32A14] transition-colors hover:bg-[#A32A14] hover:text-white active:scale-90"><Plus className="h-5 w-5" /></button>
);

export const MenuPage: React.FC = () => {
  const { setIsMenuOriginalOpen } = useStore();
  const { dishes, lines, add } = useTable();
  const reduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [kitchen, setKitchen] = useState<Kitchen>('all');
  const [pick, setPick] = useState<Pick | null>(null);
  const [sort, setSort] = useState<Sort>('menu');
  const [open, setOpen] = useState<MenuItem | null>(null);
  const [here, setHere] = useState('');
  const chips = useRef<HTMLDivElement>(null);
  const table = useRef<HTMLDivElement>(null);
  const atTable = useInView(table, { margin: '0px 0px -35% 0px' });

  const qty = useMemo(() => new Map(lines.map((l) => [l.dish.item.id, l.qty])), [lines]);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const ring = dishes.filter((d) => d.img).slice(0, 10);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const test = PICKS.find((p) => p.id === pick)?.test;
    const match = ({ item: m }: TableDish) =>
      (!q || [m.name, m.description, m.category, m.subcategory ?? ''].some((t) => t.toLowerCase().includes(q))) &&
      (kitchen === 'all' || m.dietary === kitchen) &&
      (!test || test(m));
    const found = dishes.filter(match);
    const by = SORTS[sort];
    if (by) found.sort((a, b) => by(a.item, b.item));
    return MENU_CATEGORIES.filter((c) => c !== 'All')
      .map((name) => ({ name, id: slug(name), items: found.filter((d) => d.item.category === name) }))
      .filter((g) => g.items.length > 0);
  }, [dishes, query, kitchen, pick, sort]);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const filtered = !!query.trim() || kitchen !== 'all' || pick !== null;
  const reset = () => { setQuery(''); setKitchen('all'); setPick(null); };

  // Mark the section being read, and keep its chip in view.
  const ids = groups.map((g) => g.id).join();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setHere(e.target.id)),
      { rootMargin: '-30% 0px -65% 0px' },
    );
    ids.split(',').forEach((id) => { const el = id && document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  useEffect(() => {
    const bar = chips.current;
    const chip = bar?.querySelector<HTMLElement>(`[data-id="${here}"]`);
    if (bar && chip) bar.scrollTo({ left: chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
  }, [here, reduced]);

  const chip = (on: boolean) => `shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${on ? 'bg-[#12442F] text-white' : 'text-[#5B4F43] hover:bg-[#EFE1C2]'}`;

  return (
    <div className="bg-[#FBF3E0] text-[#241E19]">
      {/* ---------- Opening ---------- */}
      <header className="relative min-h-[min(100svh,900px)] overflow-hidden bg-[#8A2110] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(70%_90%_at_20%_60%,rgba(255,255,255,0.1),transparent_65%)]" />
        <div className="menu-ring" aria-hidden="true">
          <div className="hero-cloth" />
          <div className="menu-ring-turn absolute inset-0">
            {ring.map((d, i) => {
              const a = (i / ring.length) * Math.PI * 2;
              return (
                <span key={d.item.id} className="absolute h-[19%] w-[19%] rounded-full bg-[#FFFDF6] p-[1%] shadow-[0_0_0_3px_#3A2413,0_10px_20px_rgba(60,30,10,0.4)]" style={{ left: `${50 + 38 * Math.cos(a) - 9.5}%`, top: `${50 + 38 * Math.sin(a) - 9.5}%` }}>
                  <DishPhoto dish={d} className="h-full w-full" />
                </span>
              );
            })}
          </div>
          <img src="/assets/images/logo-small.webp" alt="The Eden Park logo" className="absolute left-[38%] top-[38%] aspect-square w-[24%] rounded-full object-cover shadow-[0_0_0_6px_#E4CF9C]" />
        </div>
        <div className="relative mx-auto max-w-[1320px] px-5 pb-56 pt-28 sm:px-8 sm:pb-64 lg:pb-24 lg:pt-40">
          <div className="lg:max-w-[52%]">
            <h1 className="font-poster text-[clamp(4.5rem,11vw,10rem)] font-normal uppercase leading-[1.02]">
              <span className="sr-only">The Eden Park menu, Chittoor: </span>
              {['Come', 'hungry'].map((w, i) => (
                <span key={w} className="block overflow-hidden">
                  <motion.span className={`block ${i ? 'text-[#F7B52C]' : ''}`} initial={reduced ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.35 + i * 0.1, ease: EASE }}>{w}</motion.span>
                </span>
              ))}
            </h1>
            <p className="mt-4 max-w-md leading-relaxed text-white/90">{dishes.length} dishes from two separate kitchens. Add the ones you want and send them to us on WhatsApp.</p>
            <div className="relative mt-7 max-w-lg">
              <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A32A14]" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} type="text" aria-label="Search the menu" placeholder="Search biryani, paneer, prawns" className="w-full rounded-full bg-[#FFFBF0] py-4 pl-14 pr-14 text-[#241E19] placeholder-[#6B5E50] outline-none focus:ring-4 focus:ring-[#F7B52C]" />
              {query && <button onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full hover:bg-[#EFE1C2]"><X className="h-4 w-4 text-[#241E19]" /></button>}
            </div>
            <button onClick={() => setIsMenuOriginalOpen(true)} className="mt-5 inline-flex items-center gap-2 py-1 text-sm font-bold underline decoration-white/50 underline-offset-4 hover:decoration-white"><BookOpen className="h-4 w-4" /> See the printed menu cards</button>
          </div>
        </div>
      </header>

      {/* ---------- Sections and filters ---------- */}
      <div className="sticky top-0 z-30 border-b border-[#E5D5B0] bg-[#FBF3E0] pt-[76px]">
        <div ref={chips} className="no-scrollbar relative mx-auto flex max-w-[1320px] gap-1 overflow-x-auto px-3 py-2.5 sm:px-6">
          {groups.map((g) => (
            <button key={g.id} data-id={g.id} aria-current={here === g.id ? 'true' : undefined} className={chip(here === g.id)} onClick={() => document.getElementById(g.id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })}>{g.name}</button>
          ))}
        </div>
      </div>
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-6 gap-y-3 px-5 pt-6 sm:px-8">
        <div className="flex rounded-full bg-[#EFE1C2] p-1" role="group" aria-label="Kitchen">
          {([['all', 'All'], ['veg', 'Veg'], ['non-veg', 'Non-veg']] as [Kitchen, string][]).map(([k, label]) => (
            <button key={k} aria-pressed={kitchen === k} onClick={() => setKitchen(k)} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${kitchen === k ? 'bg-white shadow' : 'text-[#5B4F43]'}`}>
              {k !== 'all' && <VegMark veg={k === 'veg'} />}{label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1" role="group" aria-label="Quick picks">
          {PICKS.map((p) => <button key={p.id} aria-pressed={pick === p.id} onClick={() => setPick(pick === p.id ? null : p.id)} className={chip(pick === p.id)}>{p.label}</button>)}
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold text-[#5B4F43] lg:ml-auto">
          Sort
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-full border-2 border-[#DCC99C] bg-transparent px-3 py-2 text-[#241E19]">
            <option value="menu">Menu order</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="hot">Spiciest first</option>
          </select>
        </label>
      </div>
      {filtered && total > 0 && (
        <p className="mx-auto max-w-[1320px] px-5 pt-5 text-sm sm:px-8" role="status">{total} {total === 1 ? 'dish' : 'dishes'} found. <button onClick={reset} className="font-bold text-[#A32A14] underline underline-offset-4">Clear filters</button></p>
      )}

      {/* ---------- Dishes ---------- */}
      <div className="pb-28">
        {total === 0 && (
          <div className="mx-auto max-w-md px-5 py-24 text-center" role="status">
            <p className="font-poster text-4xl uppercase text-[#A32A14]">Nothing on that plate</p>
            <p className="mt-2 text-[#5B4F43]">No dish matches. Try another word, or clear the filters.</p>
            <button onClick={reset} className="mt-6 rounded-full bg-[#A32A14] px-6 py-3 text-sm font-bold text-white">Show the full menu</button>
          </div>
        )}
        {groups.map((g) => {
          const plates = g.items.filter((d) => d.img);
          const plain = g.items.filter((d) => !d.img);
          // One or two plates sit beside the list; more than that get their own row.
          const beside = plates.length > 0 && plates.length < 3 && plain.length > 0;
          return (
            <section key={g.id} id={g.id} className="mx-auto max-w-[1320px] scroll-mt-32 px-5 pt-16 sm:px-8" aria-label={g.name}>
              <RollTitle lines={[g.name]} className="border-b-2 border-[#A32A14] pb-2 text-4xl text-[#A32A14] sm:text-6xl" />
              <div className={beside ? `lg:grid lg:items-start lg:gap-14 ${plates.length === 1 ? 'lg:grid-cols-[280px_1fr]' : 'lg:grid-cols-[560px_1fr]'}` : ''}>
                {plates.length > 0 && (
                  <ul className={`mt-8 grid gap-x-5 gap-y-10 ${beside && plates.length === 1 ? 'grid-cols-1 max-lg:max-w-[260px]' : beside ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'}`}>
                    {plates.map((d, i) => (
                      <motion.li key={d.item.id} className="group flex flex-col" initial={reduced ? false : { y: 50 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease: EASE }}>
                        <button onClick={() => setOpen(d.item)} className="flex flex-1 flex-col justify-start text-left" aria-label={`${d.item.name}, details`}>
                          <span className="relative mx-auto block aspect-square w-full max-w-[250px] rounded-full bg-[#FFFDF6] p-2 shadow-[0_0_0_3px_#3A2413,0_16px_28px_rgba(74,36,21,0.28)] transition duration-500 group-hover:rotate-[14deg] group-hover:shadow-[0_0_0_3px_#3A2413,0_0_0_14px_#F28A1E,0_22px_34px_rgba(74,36,21,0.35)]">
                            <DishPhoto dish={d} className="h-full w-full" />
                          </span>
                          <span className="mt-6 flex items-start gap-2 font-poster text-xl uppercase leading-tight text-[#12442F]"><span>{d.item.name}</span><span className="mt-1 flex items-center gap-1"><VegMark veg={d.item.dietary === 'veg'} /><Heat level={d.item.spiceLevel} /></span></span>
                          <span className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#6B5E50]">{d.item.description}</span>
                        </button>
                        <div className="mt-3 flex items-center justify-between"><span className="font-poster text-2xl">₹{d.item.price}</span><AddControl item={d.item} qty={qty.get(d.item.id) ?? 0} onAdd={(n) => add({ [d.item.id]: n })} /></div>
                      </motion.li>
                    ))}
                  </ul>
                )}
                {plain.length > 0 && (
                  <ul className={`mt-6 ${beside ? '' : 'md:grid md:grid-cols-2 md:gap-x-14'}`}>
                    {plain.map((d) => (
                      <li key={d.item.id} className="flex items-center gap-4 border-b border-[#E5D5B0] py-4">
                        <button onClick={() => setOpen(d.item)} className="min-w-0 flex-1 text-left hover:text-[#A32A14]" aria-label={`${d.item.name}, details`}>
                          <span className="flex items-center gap-2 text-base font-bold leading-tight"><VegMark veg={d.item.dietary === 'veg'} /><span>{d.item.name}</span><Heat level={d.item.spiceLevel} /></span>
                          <span className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#6B5E50]">{d.item.description}</span>
                        </button>
                        <span className="font-poster text-xl">₹{d.item.price}</span>
                        <AddControl item={d.item} qty={qty.get(d.item.id) ?? 0} onAdd={(n) => add({ [d.item.id]: n })} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <div ref={table}><SetYourTable /></div>

      {/* ---------- Running total (the table shows its own bill) ---------- */}
      <AnimatePresence>
        {count > 0 && !atTable && (
          <motion.div className="fixed inset-x-3 bottom-12 z-40 mx-auto flex max-w-md items-center justify-between gap-4 rounded-full bg-[#1A1613] py-2 pl-6 pr-2 text-white shadow-[0_14px_36px_rgba(0,0,0,0.4)]" initial={reduced ? false : { y: 120 }} animate={{ y: 0 }} exit={{ y: 120 }} transition={{ type: 'spring', stiffness: 220, damping: 24 }}>
            <a href="/menu#table" className="text-sm font-semibold hover:underline">{count} {count === 1 ? 'plate' : 'plates'}, <span className="font-poster text-xl font-normal text-[#F7B52C]">{rupees(orderTotal(lines))}</span></a>
            <a href={bookingLink(lines)} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#F7B52C] px-5 py-3 text-sm font-bold text-[#1A1613]">Book a table <ArrowRight className="h-4 w-4" /></a>
          </motion.div>
        )}
      </AnimatePresence>
      <DishDetailModal item={open} onClose={() => setOpen(null)} />
    </div>
  );
};
