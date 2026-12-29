import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EASE, RollTitle } from './shared';

const PHOTOS = [
  { img: 'biryani', alt: 'Chicken biryani with fried onions and mint' },
  { img: 'curries', alt: 'Bowls of paneer, palak and butter curries' },
  { img: 'tandoori', alt: 'Tandoori platter with paneer, kebabs, chicken and prawns' },
  { img: 'chef', alt: 'Andhra chicken fry with curry leaves and green chilli' },
];

export const KitchenFeasts: React.FC = () => {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['-9%', '9%']);
  return (
    <section id="experience" className="scroll-mt-16 bg-[#FBF3E0] px-3 pb-20 sm:px-5 lg:pb-28">
      <div ref={ref} className="relative overflow-hidden rounded-[28px] bg-[#0D1512] text-white sm:rounded-[36px]">
        <motion.img
          src="/assets/images/hero-slide-2.jpg"
          alt="The Eden Park lit up at night, with garden tables under string lights"
          loading="lazy"
          className="absolute inset-0 h-full w-full scale-[1.2] object-cover"
          style={reduced ? undefined : { y: drift }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,16,13,0.92),rgba(8,16,13,0.55)_50%,rgba(8,16,13,0.1))]" />
        {/* Sparks off the charcoal */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <span key={i} className="ember" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-(i * 0.9)}s`, animationDuration: `${6 + (i % 5)}s` }} />
          ))}
        </div>
        <div className="relative mx-auto max-w-[1320px] px-6 pb-56 pt-16 sm:px-10 lg:pb-64 lg:pt-24">
          <RollTitle
            lines={['Two kitchens.', 'One garden.', <span key="g" className="text-[#F7B52C]">Andhra fire.</span>]}
            className="text-5xl sm:text-7xl lg:text-[5.6rem]"
          />
          <p className="mt-5 max-w-lg leading-relaxed text-white/85">
            Veg and non-veg are cooked in separate kitchens, with separate cooks, cookware and cutlery. Eat on the lawn under the lights, or inside in the AC hall.
          </p>
          <a href="/menu" className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-sm font-bold transition-colors hover:bg-white hover:text-[#1A1613]">
            See the menu <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-44 max-w-[1320px] sm:px-5 lg:-mt-48">
        <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto px-3 pb-8 pt-2 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible">
          {PHOTOS.map((p, i) => (
            <motion.div
              key={p.img}
              className="group aspect-[4/5] w-[240px] shrink-0 snap-center overflow-hidden rounded-3xl shadow-[0_22px_44px_rgba(40,25,10,0.28)] lg:w-auto"
              initial={reduced ? false : { y: 90, rotate: i % 2 ? 3 : -3 }}
              whileInView={{ y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
            >
              <img src={`/assets/images/book/${p.img}.jpg`} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
