import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE, RollTitle, WhatsAppIcon } from './shared';
import { whatsappLink } from './tableMenu';

const ROOMS = [
  { name: 'Highway premium', desc: 'King-size bed, work desk and a highway view', color: '#12442F' },
  { name: 'Garden suite', desc: 'Private balcony looking over the lawn', color: '#A32A14' },
  { name: 'Family cottage', desc: 'Two rooms, a kitchenette and garden access', color: '#8A5A0C' },
];

/** Rooms are not open yet, so they hang here as key tags to ask about. */
export const Stays: React.FC = () => {
  const reduced = useReducedMotion();
  return (
    <section id="rooms" className="scroll-mt-16 overflow-hidden bg-[#F3E4C0] px-5 py-20 text-[#241E19] sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <RollTitle lines={['Rooms,', <span key="s" className="text-[#A32A14]">opening soon</span>]} className="text-5xl text-[#12442F] sm:text-7xl lg:text-6xl xl:text-7xl" />
          <p className="mt-4 max-w-sm leading-relaxed text-[#5B4F43]">Too late to drive on to Tirupati? Soon you can stay the night with us. Message us and we will tell you when bookings open.</p>
          <a href={whatsappLink('Hi Eden Park, please let me know when room bookings open.')} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#12442F] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#0B2C1F]">
            <WhatsAppIcon /> Tell me when it opens
          </a>
        </div>
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-5">
          {ROOMS.map((r, i) => (
            <motion.div
              key={r.name}
              style={{ backgroundColor: r.color, transformOrigin: '50% 0%' }}
              className="relative flex flex-col rounded-3xl px-6 pb-7 pt-16 text-white shadow-[0_24px_40px_rgba(60,40,10,0.28)] sm:min-h-[280px]"
              initial={reduced ? false : { rotate: i % 2 ? 14 : -14 }}
              whileInView={{ rotate: 0 }}
              whileHover={reduced ? undefined : { rotate: i % 2 ? 3 : -3 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: 'spring', stiffness: 45, damping: 4, delay: i * 0.1 }}
            >
              <span className="absolute left-1/2 top-5 h-7 w-7 -translate-x-1/2 rounded-full bg-[#F3E4C0] shadow-[inset_0_3px_5px_rgba(0,0,0,0.35)]" />
              <h3 className="font-poster text-3xl font-normal uppercase leading-tight">{r.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/85">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
