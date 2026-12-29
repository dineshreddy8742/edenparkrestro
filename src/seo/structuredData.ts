import { INITIAL_MENU_ITEMS, MENU_CATEGORIES } from '../data/menuData';
import { TURF_DAYS } from '../components/landing/turfPrices';
import { BIRYANI, BUSINESS, PRINTED, PriceGroup, VEG, rangeOf } from './facts';
import { PAGES, Page, SITE } from './site';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const hours = (opens: string, closes: string, dayOfWeek = DAYS) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek, opens, closes });
const address = {
  '@type': 'PostalAddress', streetAddress: BUSINESS.street, addressLocality: BUSINESS.city,
  addressRegion: BUSINESS.state, postalCode: BUSINESS.pin, addressCountry: 'IN',
};
const telephone = BUSINESS.phones[0].replace(/ /g, '');
const url = (page: Page) => SITE + PAGES[page].path;

const restaurant = {
  '@type': 'Restaurant', '@id': `${SITE}/#restaurant`, name: BUSINESS.name,
  alternateName: ['The Eden Park', 'Eden Park Chittoor', 'The Eden Park Resto'],
  url: `${SITE}/`, telephone, address, image: [`${SITE}/assets/images/share.jpg`, `${SITE}/assets/images/hero-slide-2.jpg`],
  logo: `${SITE}/assets/images/logo.png`, priceRange: `₹${rangeOf(PRINTED).low} to ₹${rangeOf(PRINTED).high} a dish`, currenciesAccepted: 'INR',
  servesCuisine: ['Andhra', 'South Indian', 'North Indian', 'Biryani', 'Tandoori', 'Chinese'],
  openingHoursSpecification: [hours('11:00', '23:30')], menu: url('menu'), acceptsReservations: true,
  sameAs: [BUSINESS.instagram],
  amenityFeature: ['Separate veg and non-veg kitchens', 'Garden dining', 'AC dining hall', 'Parking', 'Washrooms'].map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
};

const item = (name: string, price: number, veg: boolean, description?: string) => ({
  '@type': 'MenuItem', name, description, offers: { '@type': 'Offer', price, priceCurrency: 'INR' },
  ...(veg ? { suitableForDiet: 'https://schema.org/VegetarianDiet' } : {}),
});
const menuOf = (page: Page, name: string, sections: object[]) => ({ '@type': 'Menu', '@id': `${url(page)}#menu`, name, url: url(page), hasMenuSection: sections });
const printed = (groups: PriceGroup[]) => groups.map((g) => ({ '@type': 'MenuSection', name: `${g.chapter}: ${g.name}`, hasMenuItem: g.items.map(([n, p]) => item(n, p, g.veg)) }));

/** Facts for search engines, matching what the page itself shows. No ratings: Google does not allow a business to rate itself. */
export const structuredData = (page: Page) => {
  if (page === 'notFound') return null;
  const extra: object[] = [];
  if (page === 'home') extra.push({ '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'The Eden Park', url: `${SITE}/` });
  else extra.push({ '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: PAGES[page].name, item: url(page) },
  ] });
  if (page === 'menu') extra.push(menuOf(page, 'The Eden Park menu', MENU_CATEGORIES.filter((c) => c !== 'All').map((c) => ({
    '@type': 'MenuSection', name: c,
    hasMenuItem: INITIAL_MENU_ITEMS.filter((m) => m.category === c).map((m) => item(m.name, m.price, m.dietary === 'veg', m.description)),
  }))));
  if (page === 'biryani') extra.push(menuOf(page, 'Biryani menu', printed(BIRYANI)));
  if (page === 'veg') extra.push(menuOf(page, 'Veg menu', printed(VEG)));
  if (page === 'turf') extra.push({
    '@type': 'SportsActivityLocation', '@id': `${url('turf')}#turf`, name: 'The Eden Park Turf Arena', url: url('turf'), telephone, address,
    image: `${SITE}/assets/images/share.jpg`, priceRange: `₹${TURF_DAYS.weekday.day} to ₹${TURF_DAYS.weekend.night} an hour`, openingHoursSpecification: [hours('06:00', '22:00')],
  });
  return { '@context': 'https://schema.org', '@graph': [restaurant, ...extra] };
};
