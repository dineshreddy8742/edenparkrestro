import { INITIAL_MENU_ITEMS } from '../../data/menuData';
import { MenuItem } from '../../types';

export interface HeroDish {
  item: MenuItem;
  /** Title is split over two lines: white, then gold. */
  title: [string, string];
  kicker: string;
  /** Section background while this dish is on the front of the table. */
  color: string;
  /** Ingredient tags, taken from the menu description. */
  tags: [string, string, string];
  /** Crop of the photo inside the round plate. */
  focus: string;
  zoom: number;
}

const PLATES = '/assets/images/plates';

const dish = (name: string, file: string, rest: Omit<HeroDish, 'item'>): HeroDish[] => {
  const item = INITIAL_MENU_ITEMS.find((m) => m.name === name);
  // A dish renamed or removed from the menu simply drops off the table.
  return item ? [{ item: { ...item, image: `${PLATES}/${file}.jpg` }, ...rest }] : [];
};

export const HERO_DISHES: HeroDish[] = [
  ...dish('Hyderabad Dum Biryani', 'dum-biryani', {
    title: ['Hyderabad', 'Dum Biryani'], kicker: 'Clay dum', color: '#12442F',
    tags: ['Saffron', 'Aged basmati', 'Mint'], focus: '50% 55%', zoom: 1.3,
  }),
  ...dish('Tandoori Chicken (Full)', 'tandoori-chicken', {
    title: ['Tandoori', 'Chicken'], kicker: 'Charcoal oven', color: '#74200F',
    tags: ['Deghi mirch', 'Mustard oil', 'Garam masala'], focus: '50% 50%', zoom: 1,
  }),
  ...dish('Gongura Mutton', 'gongura-mutton', {
    title: ['Gongura', 'Mutton'], kicker: 'Andhra heritage', color: '#2B4A1C',
    tags: ['Gongura leaf', 'Goat meat', 'Slow simmered'], focus: '50% 55%', zoom: 1.05,
  }),
  ...dish('Nellore Fish Curry', 'fish-curry', {
    title: ['Nellore', 'Fish Curry'], kicker: 'Clay pot', color: '#823A10',
    tags: ['Tamarind', 'Green chilli', 'Fenugreek'], focus: '50% 50%', zoom: 1.08,
  }),
  ...dish('Butter Chicken', 'butter-chicken', {
    title: ['Butter', 'Chicken'], kicker: 'Makhani gravy', color: '#0E4A40',
    tags: ['Ripe tomato', 'Butter', 'Fenugreek'], focus: '55% 55%', zoom: 1.05,
  }),
  ...dish('Tandoori Prawns', 'tandoori-prawns', {
    title: ['Tandoori', 'Prawns'], kicker: 'Char grilled', color: '#64182A',
    tags: ['Carom seed', 'Kashmiri chilli', 'Smoked butter'], focus: '50% 52%', zoom: 1.2,
  }),
  ...dish('Paneer Butter Masala', 'paneer-butter-masala', {
    title: ['Paneer', 'Butter Masala'], kicker: 'Pure veg kitchen', color: '#1C5130',
    tags: ['Cashew', 'Tomato', 'Kasoori methi'], focus: '50% 100%', zoom: 1.35,
  }),
  ...dish('Chilli Chicken', 'chilli-chicken', {
    title: ['Chilli', 'Chicken'], kicker: 'Hot wok', color: '#7A2A0E',
    tags: ['Capsicum', 'Garlic', 'Dark soy'], focus: '72% 45%', zoom: 1.3,
  }),
];
