import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { Faq } from '../components/landing/Faq';
import { FindUs } from '../components/landing/FindUs';
import { EASE, RollTitle, VegMark, WhatsAppIcon } from '../components/landing/shared';
import { bookingLink } from '../components/landing/tableMenu';
import { INITIAL_MENU_ITEMS } from '../data/menuData';
import { ADDRESS, BIRYANI, PriceGroup, Q, Question, VEG, countOf, rangeOf } from '../seo/facts';
import { PAGES, Page } from '../seo/site';

export type InfoPageId = 'biryani' | 'veg' | 'highway' | 'contact';

interface Info {
  title: [string, string];
  intro: string;
  img: string;
  alt: string;
  heading: [string, string];
  cards: { name: string; text: string; price?: number }[];
  prices?: { heading: [string, string]; groups: PriceGroup[] };
  faq: Question[];
  more: Page[];
}

const dish = (id: string) => {
  const m = INITIAL_MENU_ITEMS.find((d) => d.id === id)!;
  return { name: m.name, text: m.description, price: m.price };
};
const biryani = rangeOf(BIRYANI);
const BOOK = '/assets/images/book';
const PHOTO = '/assets/images';

const INFO: Record<InfoPageId, Info> = {
  biryani: {
    title: ['Biryani', 'in Chittoor'],
    intro: `${countOf(BIRYANI)} biryanis, veg and non-veg, from ₹${biryani.low} to ₹${biryani.high}. Eat in the garden or the AC hall on the Bangalore–Tirupati Highway, any day until 11:30 PM.`,
    img: `${BOOK}/biryani.jpg`, alt: 'Chicken biryani with fried onions and mint',
    heading: ['Four to', 'start with'],
    cards: [dish('bir-1'), dish('bir-2'), dish('bir-6'), dish('bir-8')],
    prices: { heading: ['Every biryani,', 'with its price'], groups: BIRYANI },
    faq: [Q.biryaniPrice, Q.biryaniVeg, Q.hours, Q.book, Q.where],
    more: ['menu', 'veg', 'highway'],
  },
  veg: {
    title: ['Veg food', 'in Chittoor'],
    intro: `${countOf(VEG)} veg dishes from a kitchen that cooks nothing else. The veg side has its own cooks, cookware and cutlery.`,
    img: `${BOOK}/curries.jpg`, alt: 'Bowls of paneer, palak and butter curries',
    heading: ['Four to', 'start with'],
    cards: [dish('cur-5'), dish('bir-8'), dish('tan-1'), dish('ch-5')],
    prices: { heading: ['Every veg dish,', 'with its price'], groups: VEG },
    faq: [Q.vegOnly, Q.kitchens, Q.vegOrder, Q.hours, Q.book],
    more: ['menu', 'biryani', 'contact'],
  },
  highway: {
    title: ['Food stop on the', 'Tirupati highway'],
    intro: 'Driving between Bangalore and Tirupati? The Eden Park is right on the highway at Patnam, Chittoor. Park, eat, have a coffee and get back on the road.',
    img: `${PHOTO}/hero-slide-1.jpg`, alt: 'The Eden Park courtyard with tiled roofs and green hedges',
    heading: ['Why drivers', 'stop here'],
    cards: [
      { name: 'Easy parking', text: 'Space on site for 50 and more vehicles, so a whole convoy can stop together.' },
      { name: 'Open late', text: 'The kitchen runs from 11 AM to 11:30 PM every day of the week.' },
      { name: 'Two kitchens', text: 'Veg and non-veg are cooked apart, with separate cooks, cookware and cutlery.' },
      { name: 'Garden or AC', text: 'Sit on the lawn under the lights, or cool down in the AC hall.' },
      { name: 'Coffee', text: 'There is an Araku Coffee counter on site, and tea from ₹25 on our own menu.' },
      { name: 'Washrooms', text: 'Washrooms on site for travellers and families.' },
    ],
    faq: [Q.where, Q.late, Q.parking, Q.washroom, Q.kitchens, Q.rooms],
    more: ['menu', 'veg', 'contact'],
  },
  contact: {
    title: ['Find', 'The Eden Park'],
    intro: `${ADDRESS}. Call us for a table, a turf slot or directions on the way.`,
    img: `${PHOTO}/hero-slide-2.jpg`, alt: 'The Eden Park at night, with garden tables under string lights',
    heading: ['Timings', 'and booking'],
    cards: [
      { name: 'Restaurant', text: 'Every day, 11:00 AM to 11:30 PM.' },
      { name: 'Turf', text: 'Every day, 6:00 AM to 10:00 PM. Box cricket and 5v5 football.' },
      { name: 'Book', text: 'Call +91 96033 08999 or +91 96033 04999, or message us on WhatsApp.' },
    ],
    faq: [Q.where, Q.hours, Q.book, Q.turfPrice, Q.parking, Q.rooms],
    more: ['menu', 'turf', 'highway'],
  },
};

const Prices: React.FC<NonNullable<Info['prices']>> = ({ heading, groups }) => (
  <section className="bg-[#F3E4C0] px-5 py-16 sm:px-8 lg:py-24">
    <div className="mx-auto max-w-[1320px]">
      <RollTitle lines={[heading[0], <span key="b" className="text-[#12442F]">{heading[1]}</span>]} className="text-4xl text-[#A32A14] sm:text-6xl" />
      <div className="mt-10 gap-x-14 md:columns-2">
        {groups.map((g) => (
          <div key={g.chapter + g.name} className="mb-10 break-inside-avoid">
            <h3 className="flex items-center gap-2 border-b-2 border-[#A32A14] pb-2 font-poster text-2xl font-normal uppercase">{groups.some((o) => o !== g && o.name === g.name) ? g.chapter : g.name} <VegMark veg={g.veg} /></h3>
            <ul className="mt-3 space-y-2.5">
              {g.items.map(([name, price]) => (
                <li key={name} className="flex items-baseline gap-2">
                  <span className="font-semibold">{name}</span><span className="min-w-3 flex-1 border-b border-dotted border-[#A08A5E]" /><span className="font-poster text-lg">₹{price}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/** Biryani, veg food, highway stop and contact share one layout; the words and prices differ. */
export const InfoPage: React.FC<{ page: InfoPageId }> = ({ page }) => {
  const still = !!useReducedMotion();
  const info = INFO[page];
  return (
    <div className="bg-[#FBF3E0] text-[#241E19]">
      <header className="text-white" style={{ backgroundColor: PAGES[page].color }}>
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:min-h-[min(100svh,820px)] lg:grid-cols-[1.15fr_1fr] lg:pb-20">
          <div>
            <h1 className="font-poster text-[clamp(3.200rem,7vw,7rem)] font-normal uppercase leading-[1.05]">
              {info.title.map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span className={`block ${i ? 'text-[#F7B52C]' : ''}`} initial={still ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.3 + i * 0.1, ease: EASE }}>{line}</motion.span>{' '}
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/90">{info.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="tel:+919603308999" className="flex items-center gap-2 rounded-full bg-[#F7B52C] px-6 py-3.5 text-sm font-bold text-[#1A1613] transition-transform hover:scale-[1.03]"><Phone className="h-4 w-4" /> Call to book</a>
              <a href={bookingLink()} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-white/55 px-6 py-3.5 text-sm font-bold transition-colors hover:bg-white hover:text-[#1A1613]"><WhatsAppIcon /> Book on WhatsApp</a>
            </div>
          </div>
          <motion.img src={info.img} alt={info.alt} className="aspect-[4/3] w-full rounded-[28px] object-cover shadow-[0_30px_60px_rgba(0,0,0,0.4)] lg:aspect-square" initial={still ? false : { rotate: 6, y: 60 }} animate={{ rotate: 0, y: 0 }} transition={{ duration: 1.1, delay: 0.3, ease: EASE }} />
        </div>
      </header>

      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:py-24">
        <RollTitle lines={[info.heading[0], <span key="b" className="text-[#12442F]">{info.heading[1]}</span>]} className="text-5xl text-[#A32A14] sm:text-7xl" />
        <ul className={`mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 ${info.cards.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {info.cards.map((c) => (
            <li key={c.name} className="border-t-2 border-[#A32A14] pt-4">
              <h3 className="font-poster text-2xl font-normal uppercase leading-tight text-[#12442F]">{c.name}</h3>
              <p className="mt-2 leading-relaxed text-[#5B4F43]">{c.text}</p>
              {c.price && <p className="mt-3 font-poster text-2xl text-[#A32A14]">₹{c.price}</p>}
            </li>
          ))}
        </ul>
      </section>

      {info.prices && <Prices {...info.prices} />}
      <Faq items={info.faq} />

      <nav className="mx-auto grid max-w-[1320px] gap-4 px-5 pb-20 sm:px-8 md:grid-cols-3" aria-label="More pages">
        {info.more.map((p) => (
          <a key={p} href={PAGES[p].path} style={{ backgroundColor: PAGES[p].color }} className="group flex items-center justify-between rounded-3xl p-7 font-poster text-3xl uppercase text-white">
            {PAGES[p].name} <ArrowRight className="h-6 w-6 text-[#F7B52C] transition-transform group-hover:translate-x-1.5" />
          </a>
        ))}
      </nav>
      <FindUs />
    </div>
  );
};

export const NotFoundPage: React.FC = () => (
  <div className="grid min-h-[100svh] place-items-center bg-[#12442F] px-5 py-32 text-center text-white">
    <div>
      <h1 className="font-poster text-6xl font-normal uppercase leading-[1.08] sm:text-8xl">Not on <span className="text-[#F7B52C]">the menu</span></h1>
      <p className="mt-4 text-white/85">We could not find that page. These ones are ready to serve.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {(['home', 'menu', 'turf', 'contact'] as Page[]).map((p) => <a key={p} href={PAGES[p].path} className="rounded-full bg-[#F7B52C] px-6 py-3 text-sm font-bold text-[#1A1613]">{PAGES[p].name}</a>)}
      </div>
    </div>
  </div>
);
