import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TableDish } from './tableMenu';

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Poster heading whose lines roll up into place when scrolled to. */
export const RollTitle: React.FC<{ lines: React.ReactNode[]; className?: string }> = ({ lines, className = '' }) => {
  const reduced = useReducedMotion();
  return (
    <motion.h2
      className={`font-poster font-normal uppercase leading-[1.1] ${className}`}
      initial={reduced ? false : 'down'}
      whileInView="up"
      viewport={{ once: true, amount: 0.4 }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            variants={{ down: { y: '105%' }, up: { y: 0 } }}
            transition={{ duration: 0.8, delay: i * 0.09, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
};

/** Round photo cropped to the food. */
export const DishPhoto: React.FC<{ dish: Pick<TableDish, 'img' | 'focus' | 'zoom' | 'item'>; className?: string }> = ({ dish, className = '' }) => dish.img === '' ? (
  // No true photo of this dish: a plain plate carrying its name.
  <span className={`grid place-items-center rounded-full bg-[radial-gradient(circle,#FFF9E8_55%,#EBDCB4_57%,#FFF9E8_62%)] p-[14%] text-center ${className}`}>
    <span className="font-poster text-[9px] uppercase leading-[1.15] text-[#7C1D10] sm:text-[11px]">{dish.item.name}</span>
  </span>
) : (
  <span className={`block overflow-hidden rounded-full ${className}`}>
    <img
      src={dish.img}
      alt={dish.item.name}
      loading="lazy"
      draggable={false}
      className="h-full w-full object-cover"
      style={{ objectPosition: dish.focus, transform: `scale(${dish.zoom})`, transformOrigin: dish.focus }}
    />
  </span>
);

export const VegMark: React.FC<{ veg: boolean }> = ({ veg }) => (
  <span
    className={`inline-grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[3px] border-[1.5px] bg-white ${veg ? 'border-emerald-700' : 'border-red-700'}`}
    role="img"
    aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'}
  >
    <span className={`h-1.5 w-1.5 rounded-full ${veg ? 'bg-emerald-700' : 'bg-red-700'}`} />
  </span>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 18.200c-1.500 0-3-.4-4.200-1.200l-.3-.2-3 .8.800-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.200-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.100-.7.300-.7.800-1 1.600-1 2.600.1 1.200.6 2.300 1.300 3.300 1.300 1.900 2.900 3.200 5 4 1.500.5 2.100.5 2.900.4.5-.1 1.500-.6 1.700-1.200.2-.6.200-1.100.1-1.200 0-.1-.2-.2-.4-.3Z" />
  </svg>
);
