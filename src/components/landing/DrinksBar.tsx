import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useStore } from '../../context/StoreContext';
import { EASE } from './shared';

const DRINKS = [
  { id: 'bev-1', bg: '#0F5A54', liquid: ['#FFFDF4', '#E9E2CC'], garnish: '#8B5A34' },
  { id: 'bev-2', bg: '#80520A', liquid: ['#29B6E8', '#0B62B8'], garnish: '#F6E04B' },
  { id: 'bev-3', bg: '#7C1D10', liquid: ['#FFC23C', '#F0761B'], garnish: '#6FBF3B' },
  { id: 'bev-6', bg: '#2E5A24', liquid: ['#8E3FA8', '#421257'], garnish: '#B98AD0' },
  { id: 'bev-5', bg: '#8E2440', liquid: ['#FFD3DF', '#EE6F98'], garnish: '#FFF4E3' },
];
const TILT = [-5, 3.5, -3, 5, -4];
const PHRASES = ['Too much fire?', 'Cool it down.'];

/** Drawn glass, filled the first time it is seen. */
const Glass: React.FC<{ id: string; liquid: string[]; garnish: string; still: boolean }> = ({ id, liquid, garnish, still }) => (
  <svg viewBox="0 0 160 210" className="h-full w-full" aria-hidden="true">
    <defs>
      <linearGradient id={`l-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={liquid[0]} /><stop offset="1" stopColor={liquid[1]} /></linearGradient>
      <clipPath id={`c-${id}`}><path d="M39 52H121L111 190Q110 198 102 198H58Q50 198 49 190Z" /></clipPath>
    </defs>
    <path d="M96 60L118 6L132 2" stroke="#FFF8E8" strokeWidth="6" fill="none" strokeLinecap="round" />
    <g clipPath={`url(#c-${id})`}>
      <rect x="30" y="40" width="100" height="165" fill="#fff" opacity=".16" />
      <motion.g initial={still ? false : { y: 140 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1.8, delay: 0.3, ease: EASE }}>
        <path className={still ? '' : 'drink-wave'} d="M-70 74Q-50 66 -30 74T10 74T50 74T90 74T130 74T170 74V215H-70Z" fill={`url(#l-${id})`} />
        <rect x="56" y="82" width="24" height="24" rx="5" fill="#fff" opacity=".38" transform="rotate(-14 68 94)" />
        <rect x="84" y="98" width="22" height="22" rx="5" fill="#fff" opacity=".3" transform="rotate(18 95 109)" />
      </motion.g>
      {!still && [58, 74, 90, 102].map((x, i) => <circle key={x} className="drink-bubble" cx={x} cy="190" r={2 + (i % 2)} fill="#fff" opacity=".6" style={{ animationDelay: `${-i * 0.8}s` }} />)}
    </g>
    <path d="M36 46H124L113 191Q112 201 102 201H58Q48 201 47 191Z" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="4" strokeLinejoin="round" />
    <circle cx="40" cy="48" r="20" fill={garnish} /><circle cx="40" cy="48" r="14" fill="#fff" opacity=".35" />
    <path d="M40 30V66M22 48H58M28 36L52 60M52 36L28 60" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
  </svg>
);

/** Text that keeps running along a wavy ribbon. */
const WavyRibbon: React.FC<{ names: string[]; still: boolean }> = ({ names, still }) => {
  const box = useRef<SVGSVGElement>(null);
  const unit = useRef<SVGTextElement>(null);
  const path = useRef<SVGTextPathElement>(null);
  const inView = useInView(box);
  const phrase = names.map((n) => `${n}  ✦  `).join('');

  useEffect(() => {
    if (still || !inView) return;
    let frame = 0, x = 0, last = performance.now();
    let period = unit.current?.getComputedTextLength() || 0;
    document.fonts.ready.then(() => { period = unit.current?.getComputedTextLength() || period; });
    const tick = (now: number) => {
      x += Math.min(now - last, 50) * 0.06;
      last = now;
      if (period) path.current?.setAttribute('startOffset', String(-(x % period)));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, still, phrase]);

  const wave = 'M-40 62C160 14 330 14 520 62S880 110 1080 62S1400 14 1640 62S1900 96 2100 62';
  const text = 'fill-[#FFF8E8] font-poster text-[25px] uppercase tracking-[0.12em]';
  return (
    <svg ref={box} viewBox="0 0 1600 124" preserveAspectRatio="xMidYMid slice" className="block h-[124px] w-full" aria-hidden="true">
      <path id="drink-ribbon" d={wave} fill="none" stroke="#7C1D10" strokeWidth="50" />
      <text ref={unit} className={text} visibility="hidden" xmlSpace="preserve">{phrase}</text>
      <text className={text} dy="9" xmlSpace="preserve"><textPath ref={path} href="#drink-ribbon">{phrase.repeat(4)}</textPath></text>
    </svg>
  );
};

/** Types each phrase out, waits, wipes it and types the next. */
const Typed: React.FC<{ still: boolean }> = ({ still }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const [state, setState] = useState({ phrase: 0, chars: 0, wiping: false });

  useEffect(() => {
    if (still || !inView) return;
    const { phrase, chars, wiping } = state;
    const full = PHRASES[phrase].length;
    const wait = !wiping && chars === full ? 2200 : wiping ? 35 : 85;
    const t = setTimeout(() => {
      if (!wiping) setState(chars < full ? { phrase, chars: chars + 1, wiping } : { phrase, chars, wiping: true });
      else setState(chars > 0 ? { phrase, chars: chars - 1, wiping } : { phrase: (phrase + 1) % PHRASES.length, chars: 0, wiping: false });
    }, wait);
    return () => clearTimeout(t);
  }, [state, still, inView]);

  return (
    <span ref={ref} aria-hidden="true" className="block min-h-[1.1em] whitespace-nowrap">
      {still ? PHRASES[1] : PHRASES[state.phrase].slice(0, state.chars)}
      {!still && <span className="typed-caret" />}
    </span>
  );
};

export const DrinksBar: React.FC = () => {
  const { menuItems } = useStore();
  const still = !!useReducedMotion();
  const drinks = DRINKS.flatMap((d, i) => {
    const item = menuItems.find((m) => m.id === d.id);
    return item && item.available ? [{ ...d, item, tilt: TILT[i] }] : [];
  });
  if (!drinks.length) return null;

  return (
    <section className="overflow-hidden bg-[#FBF3E0] pb-20 text-[#241E19] lg:pb-28" aria-label="Drinks">
      <WavyRibbon names={drinks.map((d) => d.item.name)} still={still} />
      <h2 className="mt-6 px-5 font-poster text-[clamp(3.200rem,13.500vw,14rem)] font-normal uppercase leading-none text-[#A32A14] sm:px-8">
        <span className="sr-only">Too much fire? Cool it down.</span>
        <Typed still={still} />
      </h2>
      <div className="no-scrollbar relative -mt-3 flex snap-x gap-5 overflow-x-auto px-6 pb-10 pt-6 sm:-mt-8 sm:px-10 lg:-mt-14 xl:justify-center">
        {drinks.map((d, i) => (
          <motion.article
            key={d.id}
            className="relative w-[230px] shrink-0 snap-center rounded-[26px] p-5 pt-6 text-white shadow-[0_24px_40px_rgba(50,20,10,0.3)] xl:w-[250px]"
            style={{ backgroundColor: d.bg }}
            initial={still ? false : { y: 160, rotate: d.tilt * 3 }}
            whileInView={{ y: i % 2 ? 18 : 0, rotate: d.tilt }}
            whileHover={{ rotate: 0, y: -12, transition: { type: 'spring', stiffness: 260, damping: 18 } }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
          >
            <div className="mx-auto h-52"><Glass id={d.id} liquid={d.liquid} garnish={d.garnish} still={still} /></div>
            <h3 className="mt-4 min-h-[2.2em] font-poster text-2xl font-normal uppercase leading-[1.1]">{d.item.name}</h3>
            <p className="mt-2 font-poster text-2xl text-[#FFD36B]">₹{d.item.price}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
