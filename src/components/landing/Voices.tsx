import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { AddReviewModal } from '../AddReviewModal';
import { EASE, RollTitle } from './shared';

export const Voices: React.FC = () => {
  const { reviews, setIsAddReviewOpen } = useStore();
  const reduced = useReducedMotion();
  const [picked, setPicked] = useState<string | null>(null);
  const current = reviews.find((r) => r.id === picked) ?? reviews[0];

  return (
    <>
      <section id="reviews" className="scroll-mt-16 bg-[#FBF3E0] px-5 py-20 text-[#241E19] sm:px-8 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <RollTitle lines={[<>What guests <span className="text-[#12442F]">say</span></>]} className="text-5xl text-[#A32A14] sm:text-7xl" />
            <button onClick={() => setIsAddReviewOpen(true)} className="rounded-full border-2 border-[#A32A14] px-6 py-3 text-sm font-bold text-[#A32A14] transition-colors hover:bg-[#A32A14] hover:text-white">Write a review</button>
          </div>
          {current && (
            <div className="mt-10 grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-14">
              <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:max-h-[440px] lg:flex-col lg:overflow-y-auto lg:px-0">
                {reviews.map((r) => (
                  <button key={r.id} aria-pressed={r.id === current.id} onClick={() => setPicked(r.id)} className={`shrink-0 rounded-2xl px-5 py-3.5 text-left transition-colors ${r.id === current.id ? 'bg-[#12442F] text-white' : 'hover:bg-[#EFE1C2]'}`}>
                    <span className="block font-poster text-lg tracking-wide">{r.userName}</span>
                    {r.userLocation && <span className="block text-xs opacity-80">{r.userLocation}</span>}
                  </button>
                ))}
              </div>
              <div className="min-h-[280px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.figure key={current.id} initial={reduced ? false : { opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={reduced ? undefined : { opacity: 0, x: -30, transition: { duration: 0.18 } }} transition={{ duration: 0.5, ease: EASE }}>
                    <div className="flex gap-1 text-[#E09A12]" role="img" aria-label={`${current.rating} out of 5 stars`}>
                      {Array.from({ length: current.rating }, (_, i) => <Star key={i} className="h-6 w-6 fill-current" />)}
                    </div>
                    <blockquote className="mt-5 max-w-3xl break-words text-xl font-medium leading-relaxed sm:text-[1.7rem] sm:leading-[1.45]">“{current.comment}”</blockquote>
                    {current.favoriteDish && <figcaption className="mt-6 text-sm text-[#6B5E50]">Favourite dish: <strong className="text-[#A32A14]">{current.favoriteDish}</strong></figcaption>}
                  </motion.figure>
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </section>
      <AddReviewModal />
    </>
  );
};
