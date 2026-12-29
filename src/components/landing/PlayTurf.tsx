import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Moon, Phone, Sun } from 'lucide-react';
import { RollTitle, WhatsAppIcon } from './shared';
import { whatsappLink } from './tableMenu';
import { TURF_DAYS, TURF_DAY_KEYS, turfDaysToday, turfMessage, turfPrice } from './turfPrices';

/** The turf, seen from above. Day/night switches both the light and the price. */
export const PlayTurf: React.FC = () => {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [night, setNight] = useState(true);
  const [days, setDays] = useState(turfDaysToday);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const left = useTransform(scrollYProgress, [0, 1], ['-6%', '104%']);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 1100]);

  return (
    <section
      id="play"
      ref={ref}
      className="turf relative scroll-mt-16 overflow-hidden text-white transition-colors duration-700"
      style={{ backgroundColor: night ? '#0C3A22' : '#2F8A3E' }}
      aria-label="Turf arena"
    >
      <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="4">
          <rect x="40" y="36" width="1120" height="528" /><path d="M600 36V564" /><circle cx="600" cy="300" r="92" />
          <rect x="40" y="170" width="150" height="260" /><rect x="1010" y="170" width="150" height="260" />
          <path d="M190 250A60 60 0 0 1 190 350M1010 250A60 60 0 0 0 1010 350" />
        </g>
      </svg>
      <div className={`absolute inset-0 transition-opacity duration-700 ${night ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_0%_0%,rgba(255,250,215,0.42),transparent_65%),radial-gradient(60%_80%_at_100%_0%,rgba(255,250,215,0.42),transparent_65%)]" />
      </div>
      <div className="absolute inset-0 bg-black/25" aria-hidden="true" />

      {!reduced && (
        <motion.svg viewBox="0 0 60 60" className="absolute bottom-10 h-14 w-14 drop-shadow-[0_12px_8px_rgba(0,0,0,0.45)] sm:h-20 sm:w-20" style={{ left, rotate: spin }} aria-hidden="true">
          <circle cx="30" cy="30" r="28" fill="#fff" />
          <path d="M30 19L40.500 26.600L36.500 39H23.500L19.500 26.600ZM30 2L37 8L30 13L23 8ZM57 24L50 27L46 20L51 13ZM47 52L41 47L45 40L54 42ZM13 52L19 47L15 40L6 42ZM3 24L10 27L14 20L9 13Z" fill="#1A1613" />
        </motion.svg>
      )}

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-10 px-6 pb-36 pt-20 sm:px-10 lg:grid-cols-[1.2fr_1fr] lg:pt-28">
        <div>
          <RollTitle lines={['Eat well.', <span key="p" className="text-[#F7B52C]">Play after.</span>]} className="text-6xl sm:text-8xl" />
          <p className="mt-4 max-w-md leading-relaxed text-white/90">Box cricket and 5v5 football on our own turf, next to the restaurant. Bats and balls are included, and you pay when you arrive.</p>
        </div>
        <div className="rounded-3xl bg-[#FFFBF0] p-6 text-[#241E19] shadow-2xl sm:p-8">
          <div className="mb-3 grid grid-cols-2 rounded-full bg-[#EFE1C2] p-1.5" role="group" aria-label="Day of the week">
            {TURF_DAY_KEYS.map((d) => (
              <button key={d} aria-pressed={days === d} onClick={() => setDays(d)} className={`relative rounded-full py-3 text-sm font-bold transition-colors ${days === d ? 'text-white' : 'text-[#5B4F43]'}`}>
                {days === d && <motion.span layoutId="turf-days" className="absolute inset-0 rounded-full bg-[#A32A14]" />}
                <span className="relative">{TURF_DAYS[d].label}</span>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 rounded-full bg-[#EFE1C2] p-1.5" role="group" aria-label="Time of day">
            {[false, true].map((n) => (
              <button key={String(n)} aria-pressed={night === n} onClick={() => setNight(n)} className={`relative flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition-colors ${night === n ? 'text-white' : 'text-[#5B4F43]'}`}>
                {night === n && <motion.span layoutId="turf-time" className="absolute inset-0 rounded-full bg-[#12442F]" />}
                <span className="relative flex items-center gap-2">{n ? <><Moon className="h-4 w-4" /> Night</> : <><Sun className="h-4 w-4" /> Day</>}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex items-end justify-between gap-4" aria-live="polite">
            <p className="whitespace-nowrap font-poster text-5xl leading-none sm:text-6xl text-[#A32A14]">{turfPrice(days, night)}<span className="ml-2 font-sans text-sm font-semibold text-[#6B5E50]">per hour</span></p>
            <p className="text-right text-sm font-semibold leading-snug">{night ? '6 PM to 10 PM' : '6 AM to 6 PM'}<br /><span className="font-normal text-[#6B5E50]">{night ? 'Under floodlights' : 'In the open air'}</span></p>
          </div>
          <a href={whatsappLink(turfMessage(days, night))} target="_blank" rel="noreferrer" className="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#A32A14] py-3.5 text-sm font-bold text-white hover:bg-[#86200E]">
            <WhatsAppIcon /> Ask for a slot
          </a>
          <div className="mt-4 flex justify-between text-sm font-bold text-[#12442F]">
            <a href="tel:+919603308999" className="flex items-center gap-2 py-1 hover:underline"><Phone className="h-4 w-4" /> Call the turf</a>
            <a href="/turf" className="flex items-center gap-2 py-1 hover:underline">Turf details <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
    </section>
  );
};
