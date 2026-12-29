import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { RollTitle } from './shared';

const A = '/assets/images';
const PANELS: { name: string; note: string; img: string; video?: string; pos?: string }[] = [
  { name: 'The courtyard', note: 'Tiled roofs, green hedges and hills behind', img: `${A}/hero-slide-1.jpg`, pos: '25% 50%' },
  { name: 'After dark', note: 'String lights over the garden tables', img: `${A}/hero-slide-2.jpg`, pos: '30% 50%' },
  { name: 'The lawn', note: 'Dining decks set into the grass', img: `${A}/hero-slide-8.jpg`, pos: '20% 50%' },
  { name: 'Coffee stop', note: 'Araku Coffee, right on site', img: `${A}/ambiance-4.jpg`, pos: '72% 50%' },
  { name: 'Rainy evening', note: 'The garden arch in a monsoon shower', img: `${A}/video-1-poster.jpg`, video: '/assets/videos/video-1.mp4' },
  { name: 'Highway sign', note: 'Look for this light on the Tirupati road', img: `${A}/video-4-poster.jpg`, video: '/assets/videos/video-4.mp4' },
  { name: 'Open parking', note: 'Room for the whole convoy', img: `${A}/ambiance-5.jpg`, pos: '80% 50%' },
];

/** Tall strips that open up one at a time. The two video strips play while open. */
export const PlacePanels: React.FC = () => {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(1);
  const videos = useRef<Record<number, HTMLVideoElement | null>>({});

  useEffect(() => {
    Object.entries(videos.current).forEach(([i, v]) => {
      if (!v) return;
      if (Number(i) === open && !reduced) v.play().catch(() => {});
      else v.pause();
    });
  }, [open, reduced]);

  return (
    <section id="gallery" className="scroll-mt-24 overflow-hidden bg-[#FBF3E0] px-5 pb-20 sm:px-8 lg:pb-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="text-center">
          <RollTitle lines={[<>Dining at <span className="text-[#12442F]">Eden Park</span></>]} className="whitespace-nowrap text-[10vw] text-[#A32A14] sm:text-7xl" />
          <p className="mx-auto mt-3 max-w-md text-[#5B4F43]">A lawn, a courtyard, a coffee counter and plenty of parking, just off the highway.</p>
        </div>
        <div className="mt-10 flex h-[620px] flex-col gap-2 md:h-[500px] md:flex-row md:gap-2.5">
          {PANELS.map((p, i) => {
            const on = open === i;
            return (
              <button
                key={p.name}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                onClick={() => setOpen(i)}
                aria-expanded={on}
                className="group relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-2xl bg-[#1A1613] text-left text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:rounded-3xl"
                style={{ flexGrow: on ? 7.5 : 1 }}
              >
                <img src={p.img} alt={`${p.name} at The Eden Park, Chittoor. ${p.note}`} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${on ? 'scale-105' : 'scale-100 brightness-[0.7]'}`} style={{ objectPosition: p.pos }} />
                {p.video && on && (
                  <video ref={(el) => { videos.current[i] = el; }} src={p.video} poster={p.img} muted loop playsInline autoPlay={!reduced} className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <span className={`absolute bottom-5 left-5 w-72 transition duration-500 md:bottom-7 md:left-7 ${on ? 'opacity-100 delay-200' : 'translate-y-4 opacity-0'}`}>
                  <span className="block font-poster text-3xl italic md:text-5xl">{p.name}</span>
                  <span className="mt-1 block text-sm text-white/85">{p.note}</span>
                </span>
                <span aria-hidden="true" className={`absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap text-sm font-bold transition-opacity md:bottom-6 md:left-1/2 md:top-auto md:-translate-x-1/2 md:translate-y-0 md:[writing-mode:vertical-rl] md:rotate-180 ${on ? 'opacity-0' : 'opacity-100 delay-300'}`}>
                  {p.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
