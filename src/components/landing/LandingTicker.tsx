import React from 'react';

const NOTES = [
  'Hyderabad dum biryani, sealed in clay',
  'Separate veg and non-veg kitchens',
  'Garden gazebos and AC family halls',
  'Box cricket and football turf, 6 AM to 10 PM',
  'On the Bangalore–Tirupati highway',
  'Rooms and parking for highway travellers',
];

/** Thin strip fixed to the bottom of the landing page. */
export const LandingTicker: React.FC = () => (
  <>
    {/* Keeps the end of the footer clear of the fixed strip */}
    <div className="h-9 bg-[#16120E]" aria-hidden="true" />
    <div className="fixed inset-x-0 bottom-0 z-40 h-9 overflow-hidden border-t border-white/15 bg-[#A32A14] text-[#FFF8E8]">
      <div className="hero-ticker flex h-full w-max items-center">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {NOTES.map((note) => (
              <li key={note} className="flex items-center whitespace-nowrap font-wide text-[11px] font-bold uppercase tracking-[0.08em]">
                <span className="px-6">{note}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#F7B52C]" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  </>
);
