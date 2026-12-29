import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Flame, Minus, Plus, X } from 'lucide-react';
import { MenuItem } from '../types';
import { DishPhoto, EASE, VegMark } from './landing/shared';
import { useTable } from './landing/TableContext';

interface Props {
  item: MenuItem | null;
  onClose: () => void;
}

const SPICE = ['Mild', 'Medium', 'Spicy', 'Very hot'];

export const DishDetailModal: React.FC<Props> = ({ item, onClose }) => {
  const { dishes, lines, add } = useTable();
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  const id = item?.id;

  // Escape closes; focus moves in, stays in, and returns to where it was.
  useEffect(() => {
    if (!id) return;
    const before = document.activeElement as HTMLElement | null;
    box.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close.current();
      if (e.key !== 'Tab' || !box.current) return;
      const stops = box.current.querySelectorAll<HTMLElement>('button');
      const first = stops[0], last = stops[stops.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); before?.focus({ preventScroll: true }); };
  }, [id]);

  if (!item) return null;
  const dish = dishes.find((d) => d.item.id === item.id);
  const qty = lines.find((l) => l.dish.item.id === item.id)?.qty ?? 0;

  return (
    <div className="fixed inset-0 z-[55] grid place-items-center overflow-y-auto bg-[#1A0D06]/75 p-4" onClick={onClose}>
      <motion.div
        ref={box}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl overflow-hidden rounded-[28px] bg-[#FFFBF0] text-[#241E19] shadow-2xl outline-none md:grid md:grid-cols-[0.9fr_1fr]"
        initial={reduced ? false : { y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <button onClick={onClose} aria-label="Close" className="hero-round absolute right-3 top-3 z-10 bg-white text-[#1A1613] shadow-md hover:bg-[#F7B52C]"><X className="h-5 w-5" /></button>
        <div className={`grid place-items-center p-8 ${item.dietary === 'veg' ? 'bg-[#12442F]' : 'bg-[#A32A14]'}`}>
          <motion.div
            className="aspect-square w-48 rounded-full bg-[#FFFDF6] p-2.5 shadow-[0_0_0_4px_#3A2413,0_0_0_18px_#F28A1E,0_24px_40px_rgba(0,0,0,0.4)] md:w-full md:max-w-[260px]"
            initial={reduced ? false : { rotate: -100, scale: 0.6 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 80, damping: 13 }}
          >
            {dish && dish.img ? <DishPhoto dish={dish} className="h-full w-full" /> : (
              <span className="grid h-full w-full place-items-center rounded-full border-2 border-[#EBDCB4] p-6 text-center font-poster text-2xl uppercase leading-tight text-[#7C1D10]">{item.name}</span>
            )}
          </motion.div>
        </div>
        <div className="p-6 sm:p-8">
          <p className="flex items-center gap-2 pr-12 text-sm font-semibold text-[#6B5E50]"><VegMark veg={item.dietary === 'veg'} /> {item.category}</p>
          <h2 className="mt-2 font-poster text-4xl font-normal uppercase leading-[1.1] text-[#12442F]">{item.name}</h2>
          <p className="mt-3 leading-relaxed text-[#5B4F43]">{item.description}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <li className="flex items-center gap-1.5"><Flame className="h-4 w-4 text-[#A32A14]" /> {SPICE[item.spiceLevel]}</li>
            {item.preparationTime && <li className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-[#A32A14]" /> {item.preparationTime}</li>}
            {item.calories && <li>{item.calories} kcal</li>}
          </ul>
          <p className="mt-4 text-sm text-[#6B5E50]">Cooked in our separate {item.dietary === 'veg' ? 'vegetarian' : 'non-vegetarian'} kitchen.</p>
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-dashed border-[#DCC99C] pt-5">
            <span className="font-poster text-4xl text-[#A32A14]">₹{item.price}</span>
            {!dish ? <span className="text-sm font-semibold text-[#6B5E50]">Not available today</span> : qty > 0 ? (
              <div className="flex items-center rounded-full bg-[#12442F] text-white">
                <button onClick={() => add({ [item.id]: -1 })} aria-label={`Remove one ${item.name}`} className="grid h-12 w-12 place-items-center"><Minus className="h-4 w-4" /></button>
                <span className="w-6 text-center font-bold tabular-nums" aria-live="polite">{qty}</span>
                <button onClick={() => add({ [item.id]: 1 })} aria-label={`Add one more ${item.name}`} className="grid h-12 w-12 place-items-center"><Plus className="h-4 w-4" /></button>
              </div>
            ) : (
              <button onClick={() => add({ [item.id]: 1 })} className="flex items-center gap-2 rounded-full bg-[#F7B52C] px-6 py-3.5 text-sm font-bold text-[#1A1613] transition-transform hover:scale-[1.03] active:scale-95"><Plus className="h-4 w-4" /> Add to my table</button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
