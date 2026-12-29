import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, Hand, Pause, Play } from 'lucide-react';
import { DishDetailModal } from '../DishDetailModal';
import { HERO_DISHES } from './heroDishes';
import { IngredientBurst } from './IngredientBurst';

const COUNT = HERO_DISHES.length;
const STEP = 360 / COUNT;
const ORBIT = 36; // plate distance from the table centre, % of table size
const PLATE = 20; // resting plate size, % of table size
const AUTOPLAY_MS = 4600;
const EASE = [0.16, 1, 0.3, 1] as const;

const mod = (n: number) => ((n % COUNT) + COUNT) % COUNT;
const polar = (deg: number) => ({
  x: 50 + ORBIT * Math.cos((deg * Math.PI) / 180),
  y: 50 + ORBIT * Math.sin((deg * Math.PI) / 180),
});

const useIsDesktop = () => {
  const query = '(min-width: 1024px)';
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatch(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return match;
};

/** Restaurant hours are 11:00 AM - 11:30 PM, always judged in India time. */
const isOpenNow = () => {
  const [h, m] = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).format(new Date()).split(':').map(Number);
  const mins = h * 60 + m;
  return mins >= 11 * 60 && mins < 23 * 60 + 30;
};

export const LandingHero: React.FC = () => {
  const reduced = useReducedMotion();
  const desktop = useIsDesktop();
  const sectionRef = useRef<HTMLElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.4 });

  const [step, setStep] = useState(0); // unbounded, so the table never spins back
  const [playing, setPlaying] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [open, setOpen] = useState(isOpenNow);

  const active = mod(step);
  const dish = HERO_DISHES[active];

  // Desktop: front plate sits lower-left. Mobile: front plate sits at the top.
  const frontAngle = desktop ? 145 : -90;
  const dir = desktop ? 1 : -1;
  const front = polar(frontAngle);

  const rotation = useMotionValue(reduced ? 0 : -120);
  const upright = useTransform(rotation, (r) => -r);

  useEffect(() => {
    if (dragging) return;
    const target = dir * STEP * step;
    if (reduced) {
      rotation.set(target);
      return;
    }
    const controls = animate(rotation, target, { type: 'spring', stiffness: 55, damping: 13, mass: 1 });
    return () => controls.stop();
  }, [step, dir, dragging, reduced, rotation]);

  const running = playing && !reduced && !dragging && !detailOpen && inView;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep((s) => s + 1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [running, step]);

  useEffect(() => {
    const t = setInterval(() => setOpen(isOpenNow()), 60_000);
    return () => clearInterval(t);
  }, []);

  /** Turn the short way round to a given dish. */
  const goTo = useCallback((index: number) => {
    setStep((s) => {
      let delta = mod(index - s);
      if (delta > COUNT / 2) delta -= COUNT;
      return s + delta;
    });
  }, []);

  // --- Drag the table -----------------------------------------------------
  const drag = useRef({ id: -1, last: 0, startX: 0, startY: 0, moved: false });

  const pointerAngle = (e: React.PointerEvent) => {
    const r = tableRef.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  };
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { id: e.pointerId, last: pointerAngle(e), startX: e.clientX, startY: e.clientY, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    if (!d.moved) {
      if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 8) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
    }
    const now = pointerAngle(e);
    let delta = now - d.last;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    d.last = now;
    rotation.set(rotation.get() + delta);
  };
  const onPointerEnd = (e: React.PointerEvent) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    d.id = -1;
    if (!d.moved) return;
    // Carry a little of the throw, then settle on the nearest dish.
    const thrown = rotation.get() + rotation.getVelocity() * 0.12;
    setStep(Math.round((dir * thrown) / STEP));
    setDragging(false);
  };

  return (
    <>
      <motion.section
        id="home"
        ref={sectionRef}
        className="landing-hero relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden text-white lg:min-h-[620px]"
        initial={false}
        animate={{ backgroundColor: dish.color }}
        transition={{ duration: reduced ? 0 : 0.9, ease: 'easeInOut' }}
      >
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_90%_at_35%_45%,rgba(255,255,255,0.10),transparent_60%),linear-gradient(115deg,rgba(0,0,0,0.45),transparent_45%,rgba(0,0,0,0.3))]" />

        {/* ---------- Copy ---------- */}
        <div className="pointer-events-none relative z-20 mx-auto w-full max-w-[1500px] px-5 pt-24 sm:px-8 sm:pt-28 lg:flex lg:h-[100svh] lg:min-h-[620px] lg:flex-col lg:justify-center lg:px-14 lg:pb-14 lg:pt-24">
          <div className="pointer-events-auto max-w-xl lg:max-w-[44vw]">
            <h1 className="font-wide text-[10px] font-bold uppercase leading-relaxed tracking-[0.14em] text-white/80 sm:text-xs">
              The Eden Park, family restaurant in Chittoor
            </h1>

            <div className="mt-3 flex items-center gap-3 font-wide text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-200 sm:text-xs lg:mt-5">
              <span className="tabular-nums">{String(active + 1).padStart(2, '0')} / {String(COUNT).padStart(2, '0')}</span>
              <span className="h-px w-8 bg-amber-200/50" />
              <span>{dish.kicker}</span>
            </div>

            {/* Title: old and new share one grid cell so the lines roll past each other */}
            <div className="hero-title mt-2 grid font-poster uppercase lg:mt-3">
              <AnimatePresence initial={false}>
                <motion.h2 key={step} className="col-start-1 row-start-1 font-poster font-normal" exit={{ transition: { when: 'afterChildren' } }} aria-label={dish.item.name}>
                  {dish.title.map((line, i) => (
                    <span key={i} className="block overflow-hidden" aria-hidden="true">
                      <motion.span
                        className={`block whitespace-nowrap ${i ? 'text-[#F7B52C]' : 'text-[#FFF8E8]'}`}
                        initial={reduced ? false : { y: '105%' }}
                        animate={{ y: 0 }}
                        exit={{ y: reduced ? 0 : '-105%', opacity: reduced ? 0 : 1 }}
                        transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : i * 0.07, ease: EASE }}
                      >
                        {line}
                      </motion.span>
                    </span>
                  ))}
                </motion.h2>
              </AnimatePresence>
            </div>

            <motion.p
              key={`d${step}`}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
              className="mt-3 min-h-[4.2em] max-w-md text-sm lg:max-w-[33vw] xl:max-w-md leading-relaxed text-white/85 lg:mt-5 lg:text-base"
            >
              {dish.item.description}
            </motion.p>

            <div className="mt-3 flex items-center gap-4 sm:gap-5 lg:mt-5">
              <div className="flex items-center gap-2.5">
                <span
                  className={`grid h-4 w-4 place-items-center rounded-[3px] border-2 bg-white ${dish.item.dietary === 'veg' ? 'border-emerald-600' : 'border-red-600'}`}
                  role="img"
                  aria-label={dish.item.dietary === 'veg' ? 'Vegetarian' : 'Non-vegetarian'}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${dish.item.dietary === 'veg' ? 'bg-emerald-600' : 'bg-red-600'}`} />
                </span>
                <span className="font-poster text-3xl sm:text-4xl">₹{dish.item.price}</span>
              </div>
              <button
                onClick={() => setDetailOpen(true)}
                className="group flex items-center gap-2 whitespace-nowrap rounded-full bg-[#FFF8E8] px-5 py-3 text-sm font-bold text-[#1A1613] transition-transform duration-200 hover:scale-[1.04] active:scale-95 sm:px-6"
              >
                View the dish
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a href="/menu" className="hidden text-sm font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white sm:block">
                Full menu
              </a>
            </div>

            <div className="mt-4 flex items-center gap-3 lg:mt-7">
              <button onClick={() => setStep((s) => s - 1)} aria-label="Previous dish" className="hero-round border border-white/35 hover:bg-white/15">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1">
                {HERO_DISHES.map((d, i) => (
                  <button key={d.item.id} onClick={() => goTo(i)} aria-label={`Show ${d.item.name}`} aria-current={i === active} className="py-3">
                    <span className={`block h-[3px] overflow-hidden rounded-full bg-white/30 transition-all duration-500 ${i === active ? 'w-9' : 'w-4 hover:bg-white/60'}`}>
                      {i === active && (
                        <span
                          key={`${step}-${running}`}
                          className="block h-full origin-left bg-[#F7B52C]"
                          style={running ? { animation: `hero-progress ${AUTOPLAY_MS}ms linear both` } : undefined}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <button onClick={() => setStep((s) => s + 1)} aria-label="Next dish" className="hero-round bg-[#FFF8E8] text-[#1A1613] hover:scale-105">
                <ArrowRight className="h-4 w-4" />
              </button>
              {!reduced && (
                <button onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause rotation' : 'Play rotation'} className="hero-round text-white/70 hover:text-white">
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
              )}
            </div>

            <p className="mt-4 hidden items-center gap-2 text-xs text-white/70 lg:flex">
              <Hand className="h-4 w-4" /> Drag the table to turn it, or tap any plate
            </p>
          </div>
        </div>

        {/* ---------- Table ---------- */}
        <div className="relative z-10 min-h-[330px] flex-1 lg:absolute lg:inset-0 lg:min-h-0">
          <motion.div
            ref={tableRef}
            className={`hero-table ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            initial={reduced ? false : { scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: EASE }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
          >
            <div className="hero-cloth" />

            <motion.div className="absolute inset-0" style={{ rotate: rotation }}>
              <motion.img
                src="/assets/images/logo-small.webp"
                alt="The Eden Park logo"
                draggable={false}
                style={{ rotate: upright }}
                className="absolute left-[41%] top-[41%] w-[18%] aspect-square object-cover rounded-full shadow-[0_0_0_6px_#E4CF9C,0_14px_30px_rgba(60,40,10,0.35)]"
              />
              {HERO_DISHES.map((d, i) => {
                const pos = polar(frontAngle - dir * STEP * i);
                const on = i === active;
                return (
                  <motion.button
                    key={d.item.id}
                    type="button"
                    aria-label={`Show ${d.item.name}`}
                    onClick={() => { if (!drag.current.moved) goTo(i); }}
                    className="absolute rounded-full"
                    style={{
                      left: `${pos.x - PLATE / 2}%`,
                      top: `${pos.y - PLATE / 2}%`,
                      width: `${PLATE}%`,
                      height: `${PLATE}%`,
                      rotate: upright,
                      zIndex: on ? 5 : 1,
                    }}
                    animate={{ scale: on ? 1.58 : 1 }}
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 13 }}
                  >
                    <motion.span
                      className="absolute -inset-[11%] rounded-full bg-[#F28A1E] shadow-[0_18px_40px_rgba(60,30,0,0.35)]"
                      initial={false}
                      animate={{ scale: on ? 1 : 0.6, opacity: on ? 1 : 0 }}
                      transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 110, damping: 12, delay: on ? 0.12 : 0 }}
                    />
                    <span className="hero-plate">
                      <span className="block h-full w-full overflow-hidden rounded-full">
                        <img
                          src={d.item.image}
                          alt={d.item.name}
                          draggable={false}
                          className="h-full w-full object-cover"
                          style={{ objectPosition: d.focus, transform: `scale(${d.zoom})`, transformOrigin: d.focus }}
                        />
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Effects stay at the front position while the table turns beneath */}
            {!dragging && (
              <div
                className="pointer-events-none absolute z-10 h-full w-full"
                style={{ left: `${front.x - 50}%`, top: `${front.y - 50}%` }}
              >
                {!reduced && <IngredientBurst key={`b${step}`} />}
                {dish.tags.map((tag, i) => (
                  <motion.span
                    key={`${step}-${tag}`}
                    className={`hero-tag hero-tag-${i}`}
                    initial={reduced ? false : { scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.75 + i * 0.13 }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        <div className="absolute bottom-14 right-4 z-20 hidden items-center gap-2 rounded-full bg-[#1A1613]/90 px-4 py-2 text-xs font-semibold lg:flex">
          <span className={`h-2 w-2 rounded-full ${open ? 'bg-emerald-400' : 'bg-red-400'}`} />
          {open ? 'Open now, until 11:30 PM' : 'Closed now, opens 11:00 AM'}
        </div>
      </motion.section>

      <DishDetailModal item={detailOpen ? dish.item : null} onClose={() => setDetailOpen(false)} />
    </>
  );
};
