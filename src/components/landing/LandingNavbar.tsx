import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Page } from '../../seo/site';
import { Menu as MenuIcon, Phone, X } from 'lucide-react';

const LINKS: { label: string; page: Page; href: string }[] = [
  { label: 'Home', page: 'home', href: '/' },
  { label: 'Menu', page: 'menu', href: '/menu' },
  { label: 'About', page: 'home', href: '/#experience' },
  { label: 'Gallery', page: 'home', href: '/#gallery' },
  { label: 'Turf', page: 'turf', href: '/turf' },
  { label: 'Rooms', page: 'home', href: '/#rooms' },
  { label: 'Location', page: 'contact', href: '/contact' },
  { label: 'Reviews', page: 'home', href: '/#reviews' },
];

export const LandingNavbar: React.FC<{ page: Page }> = ({ page }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Home is only marked while at the top; further down you are in one of its sections.
  const isHere = (link: (typeof LINKS)[number]) =>
    page === 'home' ? link.href === '/' && !scrolled : link.page === page;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto max-w-6xl rounded-[28px] border border-white/15 text-white transition-colors duration-300 ${
          scrolled || menuOpen ? 'bg-[#12352A] shadow-[0_10px_30px_rgba(0,0,0,0.3)]' : 'bg-[#1A1613]/80 backdrop-blur-md'
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-3 pl-2.5 pr-2">
          <a href="/" onClick={() => setMenuOpen(false)} className="flex shrink-0 items-center gap-2.5" aria-label="The Eden Park, home">
            <img src="/assets/images/logo-small.webp" alt="The Eden Park logo" className="h-10 w-10 rounded-full object-cover border border-[#C5A059]" />
            <span className="font-poster text-lg uppercase leading-none tracking-wide">
              The Eden <span className="text-[#F7B52C]">Park</span>
            </span>
          </a>

          <nav className="hidden items-center lg:flex" aria-label="Main">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={isHere(link) ? 'page' : undefined}
                className={`rounded-full px-3 py-2 text-[13px] font-semibold transition-colors ${
                  isHere(link) ? 'bg-[#F7B52C] text-[#1A1613]' : 'text-white/90 hover:bg-white/15 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a href="tel:+919603308999" className="flex items-center gap-2 rounded-full bg-[#F7B52C] px-4 py-2.5 text-[13px] font-bold text-[#1A1613] transition-transform hover:scale-[1.04] active:scale-95">
              <Phone className="h-4 w-4" /> Call us
            </a>
            <button onClick={() => setMenuOpen((o) => !o)} className="grid h-10 w-10 place-items-center rounded-full lg:hidden" aria-label="Toggle navigation" aria-expanded={menuOpen}>
              {menuOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="overflow-hidden lg:hidden"
              aria-label="Mobile"
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="grid grid-cols-2 gap-x-4 px-5 pb-5 pt-2">
                {LINKS.map((link) => (
                  <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} aria-current={isHere(link) ? 'page' : undefined} className={`py-2.5 font-poster text-2xl uppercase ${isHere(link) ? 'text-[#F7B52C]' : ''}`}>
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
