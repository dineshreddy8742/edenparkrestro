import React from 'react';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { RollTitle } from './shared';

const ROAD = 'M-20 190C160 190 210 70 380 70S620 210 800 170S1040 60 1220 90';

/** The Bangalore to Tirupati road, with a car on it and Eden Park on the way. */
export const FindUs: React.FC = () => (
  <section id="recognition" className="scroll-mt-16 overflow-hidden bg-[#12442F] pb-20 pt-20 text-white lg:pt-28">
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
      <RollTitle lines={['Right on the', <span key="w" className="text-[#F7B52C]">Tirupati road</span>]} className="text-5xl sm:text-8xl" />
    </div>
    <svg viewBox="0 0 1200 270" preserveAspectRatio="xMidYMid slice" className="mt-4 h-[230px] w-full sm:h-[290px]" role="img" aria-label="Road from Bangalore to Tirupati, passing The Eden Park at Chittoor">
      <path d={ROAD} fill="none" stroke="#0A2A1D" strokeWidth="46" />
      <path d={ROAD} fill="none" stroke="#F7B52C" strokeWidth="3" strokeDasharray="22 18" className="road-line" />
      <g className="road-car">
        <rect x="-26" y="-13" width="52" height="26" rx="9" fill="#E23A1E" /><rect x="-10" y="-10" width="22" height="20" rx="4" fill="#5B1408" />
        <rect x="21" y="-10" width="5" height="6" fill="#FFF3B8" /><rect x="21" y="4" width="5" height="6" fill="#FFF3B8" />
      </g>
      <g textAnchor="middle" className="font-poster" fill="#fff">
        <text x="600" y="62" fontSize="30" fill="#F7B52C">THE EDEN PARK</text><text x="600" y="86" fontSize="16" className="font-sans" fontWeight="600">Patnam, Chittoor</text>
        <path d="M600 98V124" stroke="#F7B52C" strokeWidth="3" /><circle cx="600" cy="136" r="11" fill="#F7B52C" stroke="#fff" strokeWidth="4" />
        <text x="452" y="172" fontSize="22">← BANGALORE</text><text x="752" y="244" fontSize="22">TIRUPATI →</text>
      </g>
    </svg>
    <div className="mx-auto mt-8 grid max-w-[1320px] gap-8 px-5 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-start">
      <p className="flex gap-3 leading-relaxed"><MapPin className="mt-1 h-5 w-5 shrink-0 text-[#F7B52C]" /> Bangalore–Tirupati Highway, Patnam, Chittoor, Andhra Pradesh 517131</p>
      <p className="flex gap-3 leading-relaxed"><Clock className="mt-1 h-5 w-5 shrink-0 text-[#F7B52C]" /> Every day, 11:00 AM to 11:30 PM</p>
      <p className="flex gap-3 leading-relaxed"><Phone className="mt-1 h-5 w-5 shrink-0 text-[#F7B52C]" />
        <span><a href="tel:+919603308999" className="block hover:underline">+91 96033 08999</a><a href="tel:+919603304999" className="block hover:underline">+91 96033 04999</a></span>
      </p>
      <a href="https://maps.google.com/?q=Eden+Park+Family+Resto+Chittoor" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F7B52C] px-7 py-3.5 text-sm font-bold text-[#1A1613] transition-transform hover:scale-[1.03]">
        <Navigation className="h-4 w-4" /> Get directions
      </a>
    </div>
  </section>
);
