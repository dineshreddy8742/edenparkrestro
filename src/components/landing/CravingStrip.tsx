import React from 'react';

const P = '/assets/images/plates';
const CRAVINGS: { label: string; img: string; section: string; focus?: string; zoom?: number }[] = [
  { label: 'Biryani', img: 'dum-biryani', section: 'biryanis', focus: '50% 55%', zoom: 1.3 },
  { label: 'Tandoor', img: 'tandoori-chicken', section: 'tandoori-starters' },
  { label: 'Curries', img: 'gongura-mutton', section: 'curries-gravies' },
  { label: 'Seafood', img: 'tandoori-prawns', section: 'tandoori-starters', zoom: 1.2 },
  { label: 'Paneer', img: 'paneer-butter-masala', section: 'curries-gravies', focus: '50% 100%', zoom: 1.35 },
  { label: 'Noodles', img: 'chilli-garlic-noodles', section: 'rice-noodles', zoom: 1.2 },
  { label: 'Kebabs', img: 'mutton-seekh-kebab', section: 'tandoori-starters' },
  { label: 'Mocktails', img: 'mocktails', section: 'beverages-desserts' },
  { label: 'Sweets', img: 'lava-cake', section: 'beverages-desserts' },
];

/** Endless row of round dishes. Picking one opens that part of the menu page. */
export const CravingStrip: React.FC = () => (
  <section className="overflow-hidden bg-[#FBF3E0] py-16 text-[#241E19] lg:py-20" aria-label="Choose by craving">
    <h2 className="mx-auto max-w-[1320px] px-5 font-sans text-2xl font-bold tracking-tight sm:px-8">
      What are you <span className="font-poster font-normal italic text-[#A32A14]">craving?</span>
    </h2>
    <div className="landing-marquee mt-5 flex w-max py-3">
      {[0, 1].map((copy) => (
        <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
          {CRAVINGS.map((c) => (
            <li key={c.label} className="px-4 sm:px-6">
              <a
                tabIndex={copy === 1 ? -1 : 0}
                href={`/menu#menu-${c.section}`}
                className="group block text-center"
              >
                <span className="block h-28 w-28 overflow-hidden rounded-full ring-2 ring-[#3A2413] ring-offset-4 ring-offset-[#FBF3E0] transition duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:ring-[#F28A1E] sm:h-32 sm:w-32">
                  <img
                    src={`${P}/${c.img}.jpg`}
                    alt={c.label}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: c.focus, transform: c.zoom ? `scale(${c.zoom})` : undefined, transformOrigin: c.focus }}
                  />
                </span>
                <span className="mt-4 block font-poster text-lg tracking-wide">{c.label}</span>
              </a>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </section>
);
