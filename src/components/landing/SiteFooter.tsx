import React from 'react';
import { bookingLink } from './tableMenu';
import { ArrowUp, Phone } from 'lucide-react';

const Links: React.FC<{ title: string; items: [string, string][] }> = ({ title, items }) => (
  <div>
    <h3 className="font-poster text-lg font-normal uppercase tracking-wide text-[#F7B52C]">{title}</h3>
    <ul className="mt-3 text-sm">
      {items.map(([label, href]) => (
        <li key={label}><a href={href} className="inline-block py-1.5 text-white/85 hover:text-white hover:underline">{label}</a></li>
      ))}
    </ul>
  </div>
);

export const SiteFooter: React.FC = () => (
  <footer className="overflow-hidden bg-[#0B1F16] text-white">
    <div className="mx-auto max-w-[1320px] px-5 pt-16 sm:px-8">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div>
          <img src="/assets/images/logo-small.webp" alt="The Eden Park Resto" className="h-20 w-20 rounded-full object-cover ring-1 ring-[#C5A059]" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/80">Garden and AC dining, separate veg and non-veg kitchens, a coffee counter and a sports turf, on the Bangalore–Tirupati Highway.</p>
        </div>
        <Links title="Eat" items={[['Food menu', '/menu'], ['Biryani', '/biryani'], ['Veg food', '/veg-food'], ['Set your own table', '/menu#table'], ['Book a table', bookingLink()]]} />
        <Links title="Visit" items={[['Highway stop', '/highway-restaurant'], ['Turf arena', '/turf'], ['Photos', '/#gallery'], ['Guest reviews', '/#reviews'], ['Address and timings', '/contact']]} />
        <div>
          <h3 className="font-poster text-lg font-normal uppercase tracking-wide text-[#F7B52C]">Talk to us</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/85">Bangalore–Tirupati Highway, Patnam, Chittoor, Andhra Pradesh 517131<br />Every day, 11:00 AM to 11:30 PM</p>
          <a href="tel:+919603308999" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F7B52C] px-5 py-3 text-sm font-bold text-[#1A1613] transition-transform hover:scale-[1.03]"><Phone className="h-4 w-4" /> +91 96033 08999</a>
          <a href="tel:+919603304999" className="mt-2 block py-1 text-sm text-white/85 hover:underline">+91 96033 04999</a>
          <a href="https://www.instagram.com/theedenparkresto" target="_blank" rel="noreferrer" className="block py-1 text-sm text-white/85 hover:underline">Instagram: @theedenparkresto</a>
        </div>
      </div>

      {/* Local search terms, kept from the previous footer */}
      <div className="mt-12 space-y-2 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/65">
        <p>Popular dishes: <a href="/menu" className="hover:text-white">Hyderabadi Dum Biryani in Chittoor, Rayalaseema Chicken Fry, Chicken Ulavacharu Biryani, Mutton Ghee Roast, Paneer Butter Masala, clay tandoori naans and kebabs, Paya and Mutton Marag</a></p>
        <p>On the highway: family restaurant on the Bangalore–Tirupati Highway (NH 69/140), Chittoor bypass, Kanipakam temple and Tirumala stopover, late dining until 11:30 PM, restrooms and parking</p>
        <p>Sports and events: <a href="/turf" className="hover:text-white">box cricket turf in Chittoor, 5v5 football AstroTurf</a>, celebration lawns and gazebos</p>
      </div>
      <div className="mt-6 flex items-center justify-between text-xs text-white/70">
        <span>© {new Date().getFullYear()} The Eden Park Family Resto</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="hero-round border border-white/35 hover:bg-white/15"><ArrowUp className="h-4 w-4" /></button>
      </div>
    </div>
    <p aria-hidden="true" className="mt-4 select-none whitespace-nowrap text-center font-poster text-[21vw] uppercase leading-[0.95] text-[#12442F]">Eden Park</p>
  </footer>
);
