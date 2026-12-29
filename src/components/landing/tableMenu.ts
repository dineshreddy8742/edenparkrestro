import { useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { MenuItem } from '../../types';

/** The restaurant's WhatsApp number (same one used across the site). */
export const WHATSAPP = '919603308999';
export const whatsappLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

/** Dish id -> quantity laid on the guest's table. */
export type TableOrder = Record<string, number>;

const P = '/assets/images/plates';

// Only dishes with a photo that really shows that dish are listed here.
// Name, price, description and availability always come from the main menu.
const PICKS: { id: string; img: string; focus?: string; zoom?: number }[] = [
  { id: 'cs-1', img: 'rayalaseema-chicken-fry', focus: '65% 85%', zoom: 1.4 },
  { id: 'cs-2', img: 'guntur-chicken-fry' },
  { id: 'tan-5', img: 'tandoori-chicken' },
  { id: 'tan-6', img: 'mutton-seekh-kebab' },
  { id: 'tan-7', img: 'tandoori-prawns', zoom: 1.2 },
  { id: 'tan-1', img: 'paneer-tikka' },
  { id: 'ch-1', img: 'chilli-chicken', focus: '72% 45%', zoom: 1.3 },
  { id: 'bir-1', img: 'dum-biryani', focus: '50% 55%', zoom: 1.3 },
  { id: 'bir-2', img: 'ulavacharu-biryani', focus: '60% 65%', zoom: 1.2 },
  { id: 'bir-7', img: 'veg-dum-biryani', focus: '35% 75%', zoom: 1.35 },
  { id: 'bir-8', img: 'kaju-paneer-biryani', focus: '50% 60%', zoom: 1.5 },
  { id: 'cur-1', img: 'butter-chicken' },
  { id: 'cur-3', img: 'gongura-mutton' },
  { id: 'cur-2', img: 'mutton-rogan-josh', focus: '42% 15%', zoom: 1.55 },
  { id: 'cur-4', img: 'fish-curry', zoom: 1.08 },
  { id: 'cur-5', img: 'paneer-butter-masala', focus: '50% 100%', zoom: 1.35 },
  { id: 'cur-7', img: 'kadai-paneer', focus: '60% 50%', zoom: 1.25 },
  { id: 'rn-1', img: 'chicken-fried-rice', zoom: 1.25 },
  { id: 'rn-2', img: 'chilli-garlic-noodles', zoom: 1.2 },
  { id: 'brd-2', img: 'garlic-naan', focus: '40% 20%', zoom: 1.6 },
  { id: 'bev-3', img: 'mojito', focus: '35% 50%', zoom: 1.2 },
  { id: 'bev-1', img: 'mocktails' },
  { id: 'bev-5', img: 'falooda' },
  { id: 'bev-4', img: 'lava-cake' },
];

export interface TableDish {
  item: MenuItem;
  /** Empty when there is no photo that really shows the dish. */
  img: string;
  focus: string;
  zoom: number;
}

export const useTableDishes = (): TableDish[] => {
  const { menuItems } = useStore();
  return useMemo(() => {
    const open = menuItems.filter((m) => m.available);
    const byId = new Map(open.map((m) => [m.id, m]));
    const picked = new Set(PICKS.map((p) => p.id));
    return [
      ...PICKS.flatMap(({ id, img, focus = '50% 50%', zoom = 1 }) => {
        const item = byId.get(id);
        return item ? [{ item, img: `${P}/${img}.jpg`, focus, zoom }] : [];
      }),
      ...open.filter((m) => !picked.has(m.id)).map((item) => ({ item, img: '', focus: '50% 50%', zoom: 1 })),
    ];
  }, [menuItems]);
};

export interface OrderLine {
  dish: TableDish;
  qty: number;
}

export const orderLines = (order: TableOrder, dishes: TableDish[]): OrderLine[] => {
  const byId = new Map(dishes.map((d) => [d.item.id, d]));
  return Object.entries(order).flatMap(([id, qty]) => {
    const dish = byId.get(id);
    return dish && qty > 0 ? [{ dish, qty }] : [];
  });
};

export const orderTotal = (lines: OrderLine[]) => lines.reduce((sum, l) => sum + l.dish.item.price * l.qty, 0);

/** WhatsApp message asking for a table, with the chosen dishes if there are any. */
export const bookingLink = (lines: OrderLine[] = []) => whatsappLink(
  lines.length === 0
    ? 'Hi Eden Park, I would like to book a table.'
    : `Hi Eden Park, I would like to book a table.\n\nPlease have ready:\n${lines.map((l) => `${l.qty} x ${l.dish.item.name}`).join('\n')}\nMenu total: ${rupees(orderTotal(lines))}`,
);
