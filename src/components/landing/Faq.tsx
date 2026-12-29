import React from 'react';
import { Plus } from 'lucide-react';
import { Question } from '../../seo/facts';
import { RollTitle } from './shared';

/** Questions guests really ask. The answers stay in the page while closed, so search engines read them too. */
export const Faq: React.FC<{ items: Question[] }> = ({ items }) => (
  <section className="mx-auto grid max-w-[1320px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:py-24" aria-label="Questions">
    <RollTitle lines={['Good', <span key="k" className="text-[#A32A14]">to know</span>]} className="text-5xl text-[#12442F] sm:text-7xl" />
    <div className="border-t-2 border-[#A32A14]">
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0} className="group border-b border-[#DCC99C]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold leading-snug [&::-webkit-details-marker]:hidden">
            {q} <Plus className="h-5 w-5 shrink-0 text-[#A32A14] transition-transform group-open:rotate-45" />
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed text-[#5B4F43]">{a}</p>
        </details>
      ))}
    </div>
  </section>
);
