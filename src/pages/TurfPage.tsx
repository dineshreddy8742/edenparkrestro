import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Car, Check, Coffee, Lightbulb, Moon, Phone, Sun, Trophy } from 'lucide-react';
import { Faq } from '../components/landing/Faq';
import { FindUs } from '../components/landing/FindUs';
import { EASE, RollTitle, WhatsAppIcon } from '../components/landing/shared';
import { whatsappLink } from '../components/landing/tableMenu';
import { TURF_DAYS, TURF_DAY_KEYS, turfDaysToday, turfMessage, turfPrice } from '../components/landing/turfPrices';
import { Q } from '../seo/facts';

type Sport = 'cricket' | 'football';

const SPORTS: Record<Sport, { name: string; title: [string, string]; line: string; points: string[] }> = {
  cricket: {
    name: 'Box cricket',
    title: ['Hit it', 'over the net'],
    line: 'Fully netted box cricket on 50 mm turf, with pitch markings and a dugout for the batting side.',
    points: ['English willow and Kashmir bats included', 'Tennis and leather balls included', 'Netting on every side', 'Dugout seating for players and friends'],
  },
  football: {
    name: '5v5 football',
    title: ['Five a side', 'full speed'],
    line: 'Quick five-a-side games on cushioned 50 mm turf, with proper goals and netting that keeps the ball in play.',
    points: ['5v5 goalposts', 'Cushioned turf for easier falls', 'Wide netting around the pitch', 'Good for tournaments'],
  },
};

const EXTRAS = [
  { icon: Lightbulb, name: 'Floodlights', text: 'High-mast LEDs for night games' },
  { icon: Trophy, name: 'Kit included', text: 'Bats and balls at no extra cost' },
  { icon: Car, name: 'Free parking', text: 'Space for 50 and more vehicles' },
  { icon: Coffee, name: 'Food next door', text: 'Coffee, juices and a full kitchen' },
];

/** The pitch laid back in perspective. Lines and play change with the sport. */
const Pitch: React.FC<{ sport: Sport; night: boolean; still: boolean }> = ({ sport, night, still }) => (
  <div className="turf-stage" aria-hidden="true">
    <motion.div className="turf-board" initial={still ? false : { rotateX: 78, rotateZ: -50, y: 160 }} animate={{ rotateX: 54, rotateZ: -24, y: 0 }} transition={{ duration: 1.5, delay: 0.3, ease: EASE }}>
      <svg viewBox="0 0 600 380" className="h-full w-full overflow-visible">
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 60} width="60.500" height="380" fill={night ? (i % 2 ? '#1D6B38' : '#23783F') : (i % 2 ? '#48A64C' : '#55B658')} style={{ transition: 'fill .7s' }} />)}
        <rect x="14" y="14" width="572" height="352" fill="none" stroke="#fff" strokeWidth="5" />
        <AnimatePresence mode="wait">
          <motion.g key={sport} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {sport === 'football' ? (
              <g fill="none" stroke="#fff" strokeWidth="5">
                <path d="M300 14V366" /><circle cx="300" cy="190" r="56" /><rect x="14" y="105" width="82" height="170" /><rect x="504" y="105" width="82" height="170" />
                <rect x="-8" y="148" width="22" height="84" fill="#fff" fillOpacity=".5" /><rect x="586" y="148" width="22" height="84" fill="#fff" fillOpacity=".5" />
                {[[170, 90], [170, 290], [250, 190], [120, 190]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="11" fill="#F7B52C" stroke="#1A1613" strokeWidth="3" />)}
                {[[430, 90], [430, 290], [360, 150], [480, 190]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="11" fill="#E23A1E" stroke="#1A1613" strokeWidth="3" />)}
              </g>
            ) : (
              <g>
                <rect x="170" y="158" width="260" height="64" rx="4" fill="#D9BC82" />
                <path d="M205 152V228M395 152V228" stroke="#fff" strokeWidth="4" />
                <path d="M184 178V202M416 178V202" stroke="#7A4527" strokeWidth="9" strokeDasharray="6 3" />
                <ellipse cx="300" cy="190" rx="230" ry="140" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="4" strokeDasharray="12 12" />
                {[[208, 176], [392, 206]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="11" fill="#F7B52C" stroke="#1A1613" strokeWidth="3" />)}
                {[[440, 190], [160, 190], [300, 80], [480, 290], [120, 300], [330, 320]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="11" fill="#E23A1E" stroke="#1A1613" strokeWidth="3" />)}
              </g>
            )}
            <circle r={sport === 'football' ? 10 : 7} fill="#fff" stroke="#1A1613" strokeWidth="2.500" className={still ? '' : `turf-ball turf-ball-${sport}`} cx={still ? 300 : 0} cy={still ? 190 : 0} />
          </motion.g>
        </AnimatePresence>
      </svg>
    </motion.div>
  </div>
);

export const TurfPage: React.FC = () => {
  const still = !!useReducedMotion();
  const [sport, setSport] = useState<Sport>('cricket');
  const [night, setNight] = useState(true);
  const [days, setDays] = useState(turfDaysToday);
  const s = SPORTS[sport];
  const ask = whatsappLink(turfMessage(days, night, s.name));

  return (
    <div className="bg-[#FBF3E0] text-[#241E19]">
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden text-white transition-colors duration-700 lg:min-h-[max(100svh,640px)]" style={{ backgroundColor: night ? '#0A2C1B' : '#1C6A3C' }}>
        <div className={`absolute inset-0 bg-[radial-gradient(45%_70%_at_55%_0%,rgba(255,248,205,0.35),transparent_70%),radial-gradient(45%_70%_at_100%_0%,rgba(255,248,205,0.35),transparent_70%)] transition-opacity duration-700 ${night ? 'opacity-100' : 'opacity-0'}`} />
        <Pitch sport={sport} night={night} still={still} />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-[330px] pt-28 sm:px-8 sm:pb-[420px] lg:flex lg:min-h-[max(100svh,640px)] lg:flex-col lg:justify-center lg:pb-16 lg:pt-24">
          <div className="lg:max-w-[46%]">
            <div className="inline-grid grid-cols-2 rounded-full bg-black/30 p-1.5" role="group" aria-label="Sport">
              {(Object.keys(SPORTS) as Sport[]).map((k) => (
                <button key={k} aria-pressed={sport === k} onClick={() => setSport(k)} className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${sport === k ? 'text-[#1A1613]' : 'text-white'}`}>
                  {sport === k && <motion.span layoutId="sport" className="absolute inset-0 rounded-full bg-[#F7B52C]" transition={{ duration: 0.4, ease: EASE }} />}
                  <span className="relative">{SPORTS[k].name}</span>
                </button>
              ))}
            </div>
            <h1 className="mt-5 grid font-poster text-[clamp(3.300rem,7.200vw,7.500rem)] font-normal uppercase leading-[1.08]">
              <span className="sr-only">The Eden Park turf in Chittoor: {s.name}</span>
              <AnimatePresence initial={false}>
                <motion.span key={sport} className="col-start-1 row-start-1" aria-hidden="true">
                  {s.title.map((l, i) => (
                    <span key={l} className="block overflow-hidden">
                      <motion.span className={`block whitespace-nowrap ${i ? 'text-[#F7B52C]' : ''}`} initial={still ? false : { y: '105%' }} animate={{ y: 0 }} exit={{ y: '-105%' }} transition={{ duration: still ? 0 : 0.65, delay: i * 0.07, ease: EASE }}>{l}</motion.span>
                    </span>
                  ))}
                </motion.span>
              </AnimatePresence>
            </h1>
            <p className="mt-4 min-h-[4.800em] max-w-md lg:max-w-[23rem] xl:max-w-md leading-relaxed text-white/90">{s.line}</p>

            <div className="mt-5 inline-grid grid-cols-2 rounded-full bg-black/30 p-1.5" role="group" aria-label="Day of the week">
              {TURF_DAY_KEYS.map((d) => (
                <button key={d} aria-pressed={days === d} onClick={() => setDays(d)} className={`relative rounded-full px-5 py-2.5 text-sm font-bold ${days === d ? 'text-[#1A1613]' : ''}`}>
                  {days === d && <motion.span layoutId="page-days" className="absolute inset-0 rounded-full bg-[#FFF8E8]" transition={{ duration: 0.4, ease: EASE }} />}
                  <span className="relative">{TURF_DAYS[d].label}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
              <p className="min-w-[180px]" aria-live="polite"><span className="font-poster text-5xl">{turfPrice(days, night)}</span> <span className="text-sm">per hour<span className="sr-only">, </span><span className="block text-white/85">{night ? '6 PM to 10 PM' : '6 AM to 6 PM'}</span></span></p>
              <div className="grid grid-cols-2 rounded-full bg-black/30 p-1.5" role="group" aria-label="Time of day">
                {[false, true].map((n) => (
                  <button key={String(n)} aria-pressed={night === n} onClick={() => setNight(n)} className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold ${night === n ? 'text-[#1A1613]' : ''}`}>
                    {night === n && <motion.span layoutId="page-time" className="absolute inset-0 rounded-full bg-[#FFF8E8]" transition={{ duration: 0.4, ease: EASE }} />}
                    <span className="relative flex items-center gap-2">{n ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}{n ? 'Night' : 'Day'}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="tel:+919603308999" className="flex items-center gap-2 rounded-full bg-[#F7B52C] px-6 py-3.5 text-sm font-bold text-[#1A1613] transition-transform hover:scale-[1.03]"><Phone className="h-4 w-4" /> Call to book</a>
              <a href={ask} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-white/55 px-6 py-3.5 text-sm font-bold transition-colors hover:bg-white hover:text-[#1A1613]"><WhatsAppIcon /> Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-28">
        <RollTitle lines={['Turn up.', <span key="p" className="text-[#12442F]">We have the kit.</span>]} className="text-5xl text-[#A32A14] sm:text-7xl" />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {(Object.keys(SPORTS) as Sport[]).map((k, i) => (
            <motion.article key={k} className={`rounded-[28px] p-7 text-white sm:p-10 ${i ? 'bg-[#A32A14]' : 'bg-[#12442F]'}`} initial={still ? false : { x: i ? 90 : -90, rotate: i ? 3 : -3 }} whileInView={{ x: 0, rotate: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease: EASE }}>
              <h3 className="font-poster text-4xl font-normal uppercase sm:text-5xl">{SPORTS[k].name}</h3>
              <ul className="mt-5 space-y-3">
                {SPORTS[k].points.map((p) => <li key={p} className="flex gap-3 leading-snug"><Check className="mt-0.5 h-5 w-5 shrink-0 text-[#F7B52C]" /> {p}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>
        <ul className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {EXTRAS.map(({ icon: Icon, name, text }) => (
            <li key={name} className="flex gap-4">
              <Icon className="h-8 w-8 shrink-0 text-[#A32A14]" strokeWidth={1.75} />
              <span><span className="block font-poster text-xl uppercase text-[#12442F]">{name}</span><span className="mt-0.5 block text-sm text-[#5B4F43]">{text}</span></span>
            </li>
          ))}
        </ul>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-[#F3E4C0] p-7 sm:p-10">
          <p className="max-w-lg"><span className="block font-poster text-3xl uppercase text-[#A32A14] sm:text-4xl">Pay when you arrive</span><span className="mt-1 block text-[#5B4F43]">Open every day, 6 AM to 10 PM. Hungry after the game? The kitchen opens at 11 AM.</span></p>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+919603304999" className="flex items-center gap-2 rounded-full bg-[#12442F] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#0B2C1F]"><Phone className="h-4 w-4" /> +91 96033 04999</a>
            <a href="/menu" className="rounded-full border-2 border-[#A32A14] px-6 py-3 text-sm font-bold text-[#A32A14] hover:bg-[#A32A14] hover:text-white">See the menu</a>
          </div>
        </div>
      </section>
      <Faq items={[Q.turfPrice, Q.turfPlay, Q.turfKit, Q.turfBook, Q.where]} />
      <FindUs />
    </div>
  );
};
