import { PRINTED_PAGES, PrintedGroup } from '../components/landing/printedMenu';
import { TURF_DAYS } from '../components/landing/turfPrices';

/** Facts repeated on several pages, in the structured data and in llms.txt. */
export const BUSINESS = {
  name: 'The Eden Park Family Resto',
  street: 'Bangalore–Tirupati Highway, Patnam',
  city: 'Chittoor',
  state: 'Andhra Pradesh',
  pin: '517131',
  phones: ['+91 96033 08999', '+91 96033 04999'],
  whatsapp: 'https://wa.me/919603308999',
  instagram: 'https://www.instagram.com/theedenparkresto',
  map: 'https://maps.google.com/?q=Eden+Park+Family+Resto+Chittoor',
};
export const ADDRESS = `${BUSINESS.street}, ${BUSINESS.city}, ${BUSINESS.state} ${BUSINESS.pin}`;

export interface PriceGroup extends PrintedGroup { chapter: string }
const ALL: PriceGroup[] = PRINTED_PAGES.flatMap((p) => p.groups.map((g) => ({ ...g, chapter: p.chapter })));

export const PRINTED = ALL;
export const BIRYANI = ALL.filter((g) => g.chapter === 'Biryanis');
export const VEG = ALL.filter((g) => g.veg && g.chapter !== 'Beverages');
export const countOf = (groups: PriceGroup[]) => groups.reduce((n, g) => n + g.items.length, 0);
export const rangeOf = (groups: PriceGroup[]) => {
  const prices = groups.flatMap((g) => g.items.map(([, price]) => price));
  return { low: Math.min(...prices), high: Math.max(...prices) };
};

export type Question = [question: string, answer: string];
const { weekday: wd, weekend: we } = TURF_DAYS;

export const Q = {
  where: ['Where is The Eden Park?', `On the ${ADDRESS}.`],
  hours: ['What time does the restaurant open and close?', 'The restaurant is open every day from 11:00 AM to 11:30 PM. The turf is open from 6:00 AM to 10:00 PM.'],
  kitchens: ['Are veg and non-veg cooked separately?', 'Yes. There are two kitchens, with separate cooks, cookware and cutlery.'],
  book: ['How do I book a table?', `Call ${BUSINESS.phones[0]} or send a WhatsApp message to the same number. You can also pick your dishes on the menu page and send them with your booking.`],
  parking: ['Is there parking?', 'Yes, there is space on site for 50 and more vehicles.'],
  rooms: ['Can I stay the night?', 'Not yet. Rooms are opening soon. Message us and we will tell you when bookings open.'],
  biryaniPrice: ['How much is a biryani?', `Biryanis cost ₹${rangeOf(BIRYANI).low} to ₹${rangeOf(BIRYANI).high}. Veg biryani is ₹150, chicken biryani ₹240 and mutton biryani ₹350.`],
  biryaniVeg: ['Do you have veg biryani?', 'Yes: veg, paneer, mushroom, paneer tikka and kaju paneer biryani, cooked in the separate veg kitchen.'],
  vegOnly: ['Is The Eden Park a pure veg restaurant?', 'No, we serve both veg and non-veg. Veg food is made in its own kitchen, with separate cooks, cookware and cutlery.'],
  vegOrder: ['What veg dishes should I try?', 'Paneer Butter Masala with Garlic Naan, Kaju Paneer Biryani, Paneer Tikka and Gobi Manchurian are good ones to start with.'],
  late: ['Can I eat here late at night?', 'Yes, the restaurant is open until 11:30 PM every day.'],
  washroom: ['Are there washrooms for travellers?', 'Yes, there are washrooms on site.'],
  turfPrice: ['How much does the turf cost?', `Monday to Thursday it is ₹${wd.day} an hour in the day and ₹${wd.night} at night. Friday to Sunday it is ₹${we.day} in the day and ₹${we.night} at night. Night starts at 6 PM.`],
  turfBook: ['How do I book the turf?', `Call ${BUSINESS.phones[0]} or message us on WhatsApp with the day and time you want. You pay when you arrive.`],
  turfKit: ['Do I need to bring a bat and ball?', 'No, bats and balls are included in the price.'],
  turfPlay: ['Which sports can we play?', 'Box cricket and 5v5 football, by day or under floodlights.'],
} satisfies Record<string, Question>;
