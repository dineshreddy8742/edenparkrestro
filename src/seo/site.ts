/** The one public address of the site. Canonical links, the sitemap and llms.txt all use it. */
export const SITE = 'https://theedenparkrestro.in';

export type Page = 'home' | 'menu' | 'turf' | 'biryani' | 'veg' | 'highway' | 'contact' | 'notFound';

interface PageInfo {
  path: string;
  /** Short name for the page curtain, breadcrumbs and link lists. */
  name: string;
  color: string;
  title: string;
  description: string;
  keywords: string;
}

/** Every page of the site. Adding one here also adds it to the sitemap and builds its HTML file. */
export const PAGES: Record<Page, PageInfo> = {
  home: {
    path: '/', name: 'Eden Park', color: '#12442F',
    title: 'The Eden Park | Family Restaurant and Turf in Chittoor',
    description: 'Family restaurant in Chittoor on the Bangalore–Tirupati Highway. Andhra food, biryani, separate veg kitchen, garden and AC seating. Open 11 AM to 11:30 PM.',
    keywords: 'Eden Park Chittoor, The Eden Park Resto, best restaurant in Chittoor, family restaurant in Chittoor, restaurants near me Chittoor, garden restaurant Chittoor',
  },
  menu: {
    path: '/menu', name: 'The menu', color: '#A32A14',
    title: 'Menu and Prices | The Eden Park Restaurant, Chittoor',
    description: 'Menu and prices at The Eden Park, Chittoor: biryani, Andhra chicken fry, tandoori, Chinese, curries and breads. Pick your dishes and book on WhatsApp.',
    keywords: 'Eden Park Chittoor menu, Eden Park menu price, Chittoor restaurant menu, Andhra food Chittoor, tandoori Chittoor, Rayalaseema chicken fry',
  },
  turf: {
    path: '/turf', name: 'The turf', color: '#0C3A22',
    title: 'Box Cricket and Football Turf in Chittoor | The Eden Park',
    description: 'Box cricket and 5v5 football turf in Chittoor, 6 AM to 10 PM, floodlit. From ₹450 an hour Monday to Thursday, ₹600 Friday to Sunday. Bats and balls free.',
    keywords: 'turf in Chittoor, box cricket Chittoor, football turf Chittoor, cricket turf near me, turf booking Chittoor, turf price Chittoor',
  },
  biryani: {
    path: '/biryani', name: 'Biryani', color: '#7C1D10',
    title: 'Biryani in Chittoor from ₹150 | The Eden Park',
    description: 'Biryani in Chittoor at The Eden Park: Hyderabad dum, ulavacharu, gongura, mutton nalli, paneer and veg, from ₹150 to ₹450. Open every day until 11:30 PM.',
    keywords: 'biryani in Chittoor, best biryani in Chittoor, chicken biryani Chittoor, mutton biryani Chittoor, dum biryani near me, ulavacharu biryani',
  },
  veg: {
    path: '/veg-food', name: 'Veg food', color: '#1C6A3C',
    title: 'Veg Food in Chittoor, Separate Kitchen | The Eden Park',
    description: 'Vegetarian food in Chittoor from a separate veg kitchen: paneer curries, veg biryani, tandoori starters, Chinese and breads. See every dish with its price.',
    keywords: 'veg restaurant in Chittoor, vegetarian food Chittoor, separate veg kitchen restaurant, paneer dishes Chittoor, veg biryani Chittoor, veg food on Tirupati highway',
  },
  highway: {
    path: '/highway-restaurant', name: 'Highway stop', color: '#0B2C1F',
    title: 'Restaurant on Bangalore–Tirupati Highway | The Eden Park',
    description: 'Food stop on the Bangalore–Tirupati Highway at Patnam, Chittoor. Parking for 50+ vehicles, washrooms, coffee, garden and AC seating. Open until 11:30 PM.',
    keywords: 'restaurant on Bangalore Tirupati highway, food stop Bangalore to Tirupati, highway restaurant Chittoor, family restaurant on the way to Tirupati, late night food highway Chittoor',
  },
  contact: {
    path: '/contact', name: 'Find us', color: '#12442F',
    title: 'Address, Phone and Timings | The Eden Park, Chittoor',
    description: 'The Eden Park, Bangalore–Tirupati Highway, Patnam, Chittoor 517131. Call +91 96033 08999. Restaurant 11 AM to 11:30 PM, turf 6 AM to 10 PM, every day.',
    keywords: 'Eden Park Chittoor address, Eden Park Chittoor phone number, Eden Park Chittoor timings, restaurant Patnam Chittoor',
  },
  notFound: {
    path: '/404', name: 'Not found', color: '#12442F',
    title: 'Page not found | The Eden Park, Chittoor',
    description: 'This page does not exist. See the menu, the turf or how to find The Eden Park in Chittoor.',
    keywords: '',
  },
};

export const pageFromPath = (pathname: string): Page => {
  const path = pathname.toLowerCase().replace(/(\/index)?(\.html)?\/*$/, '') || '/';
  return (Object.keys(PAGES) as Page[]).find((p) => PAGES[p].path === path) ?? 'notFound';
};

/** Links from before the pages had their own address (/#menu, /#turf) still work. */
export const fromOldHash = (hash: string): string | null => {
  if (hash === '#home' || hash === '#book') return '/';
  if (hash === '#menu') return '/menu';
  if (hash === '#turf') return '/turf';
  if (hash === '#table' || hash.startsWith('#menu-')) return `/menu${hash}`;
  return null;
};
