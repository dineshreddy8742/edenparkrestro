/**
 * Every item on the ten printed menu cards (public/assets/menu), at the printed price.
 * A few dishes are printed on two cards with different prices; both are kept as printed.
 */
const I = '/assets/images/book';

export interface PrintedGroup {
  name: string;
  veg: boolean;
  items: [name: string, price: number][];
}

/** One page of the book. A page without groups is a full photo. */
export interface PrintedPage {
  chapter: string;
  telugu: string;
  img?: string;
  groups: PrintedGroup[];
}

// Two facing pages each, so the order matters: the first page here sits on the right, next to the welcome page.
export const PRINTED_PAGES: PrintedPage[] = [
  { chapter: 'Come hungry', telugu: 'రుచి', img: `${I}/chef.jpg`, groups: [] },

  { chapter: 'Soups and salads', telugu: 'సూప్‌లు', img: `${I}/soup.jpg`, groups: [
    { name: 'Veg soups', veg: true, items: [['Sweet Corn Soup', 150], ['Veg Manchow Soup', 160], ['Hot and Sour Soup', 150], ['Cream of Mushroom Soup', 150], ['Cream of Tomato Soup', 140], ['Palak Dhaniya Shorba', 140]] },
    { name: 'Veg salads', veg: true, items: [['Garden Green Salad', 90], ['Broccoli Salad', 190]] },
  ] },
  { chapter: 'Soups and salads', telugu: 'సూప్‌లు', img: `${I}/salad.jpg`, groups: [
    { name: 'Non-veg soups', veg: false, items: [['Sweet Corn Chicken Soup', 170], ['Chicken Hot and Sour Soup', 170], ['Chicken Manchow Soup', 180], ['Paya Soup', 220], ['Mutton Pepper Soup', 220], ['Mutton Marag', 250]] },
    { name: 'Non-veg salads', veg: false, items: [['Egg Lettuce Salad', 150], ['Chicken Tikka Salad', 220], ['Grill Chicken Salad', 220]] },
  ] },

  { chapter: 'Chef specials', telugu: 'వేపుడు', groups: [
    { name: 'Chicken', veg: false, items: [['Rayala Seema Chicken Fry', 270], ['Guntur Chicken Fry', 260], ['Kothmira Kodi Vepudu', 260], ['Karivepaku Kodi Vepudu', 260], ['Velluli Kodi Vepudu', 270], ['Pachi Mirchi Kodi Kura', 260], ['Chicken Ghee Roast', 290], ['Chicken Kaju Fry', 260], ['Chicken 65', 270], ['Chicken Kebab', 260], ['Chicken Keema Balls', 290], ['Miriyala Kodi Vepudu', 260]] },
  ] },
  { chapter: 'Chef specials', telugu: 'వేపుడు', groups: [
    { name: 'Mutton', veg: false, items: [['Mutton Ghee Roast', 390], ['Mutton Fry', 390], ['Mutton Kaju Fry', 390], ['Mutton Chops Fry', 399], ['Mutton Nalli Fry', 399], ['Mutton Keema Balls', 399]] },
    { name: 'Seafood', veg: false, items: [['Murrel Fish Fry', 260], ['Vanjaram Fish Fry', 399], ['Prawns Fry', 349], ['Prawns Roast', 349], ['Prawns Pepper Fry', 349]] },
  ] },

  { chapter: 'Tandoori starters', telugu: 'తందూరి', img: `${I}/tandoori.jpg`, groups: [
    { name: 'Veg', veg: true, items: [['Paneer Tikka', 250], ['Malai Broccoli', 270], ['Cheese Corn Tikka', 250], ['Hara Bhara Kebab', 220], ['Tandoori Gobi', 220]] },
  ] },
  { chapter: 'Tandoori starters', telugu: 'తందూరి', groups: [
    { name: 'Non-veg', veg: false, items: [['Murgh Malai Kebab', 270], ['Chicken Tikka', 270], ['Tagdi Kebab', 280], ['Pepper BBQ Chicken', 290], ['Tandoori Chicken Half', 300], ['Tandoori Chicken Full', 600], ['Mutton Seekh Kebab', 390], ['Tandoori Mutton Tikka', 390], ['Tandoori Chops', 420], ['Fish Tikka', 360], ['Tandoori Prawns', 360]] },
  ] },

  { chapter: 'Chinese starters', telugu: 'చైనీస్', img: `${I}/chinese.jpg`, groups: [
    { name: 'Veg', veg: true, items: [['Veg Manchurian', 160], ['Gobi Manchurian', 160], ['Gobi 65', 160], ['Paneer 65', 260], ['Chilli Paneer', 260], ['Mushroom Chilli', 250], ['Baby Corn Chilli', 230]] },
  ] },
  { chapter: 'Chinese starters', telugu: 'చైనీస్', groups: [
    { name: 'Non-veg', veg: false, items: [['Chilli Chicken', 260], ['Chicken Manchurian', 260], ['Chicken 65', 260], ['Dragon Chicken', 270], ['Chicken Lollipop', 250], ['Sesame Chicken', 260], ['Shanghai Chicken', 260], ['Schezwan Chicken', 270], ['Egg Chilli', 220], ['Chilli Lamb', 390]] },
  ] },

  { chapter: 'Biryanis', telugu: 'బిర్యానీ', img: `${I}/biryani.jpg`, groups: [
    { name: 'Veg biryani', veg: true, items: [['Veg Biryani', 150], ['Kaju Paneer Biryani', 250], ['Paneer Biryani', 230], ['Mushroom Biryani', 220], ['Paneer Tikka Biryani', 260]] },
  ] },
  { chapter: 'Biryanis', telugu: 'బిర్యానీ', groups: [
    { name: 'Non-veg biryani', veg: false, items: [['Chicken Biryani', 240], ['Hyderabad Dum Biryani', 250], ['Chicken Lollipop Biryani', 260], ['Chicken 65 Biryani', 260], ['Chicken Gongura Biryani', 260], ['Chicken Ulavacharu Biryani', 270], ['Chicken Fry Biryani', 270], ['Mutton Biryani', 350], ['Hyderabad Mutton Dum Biryani', 350], ['Gongura Mutton Biryani', 370], ['Mutton Nalli Biryani', 450], ['Mutton Chops Biryani', 450], ['Mutton Fry Biryani', 430]] },
  ] },

  { chapter: 'Curries', telugu: 'కూరలు', img: `${I}/curries.jpg`, groups: [
    { name: 'Veg', veg: true, items: [['Kadai Paneer', 249], ['Paneer Butter Masala', 249], ['Kaju Paneer Masala', 279], ['Palak Paneer', 229], ['Methi Paneer', 249], ['Mix Veg Curry', 119], ['Kadai Veg', 229], ['Mushroom Masala', 229]] },
  ] },
  { chapter: 'Curries', telugu: 'కూరలు', img: `${I}/south.jpg`, groups: [
    { name: 'Non-veg', veg: false, items: [['Butter Chicken', 290], ['Kadai Chicken', 260], ['Chicken Masala', 260], ['Mutton Masala', 410], ['Mutton Rogan Josh', 410], ['Kadai Mutton', 390], ['Gongura Mutton', 360], ['Egg Curry', 220]] },
  ] },

  { chapter: 'South Indian curries', telugu: 'కూరలు', groups: [
    { name: 'Non-veg', veg: false, items: [['Chicken Masala', 250], ['Chicken Kaju Masala', 270], ['Mughlai Chicken Masala', 280], ['Chicken Keema Masala', 280], ['Gongura Chicken', 260], ['Mutton Masala', 390], ['Mutton Keema Masala', 390], ['Gongura Mutton', 390], ['Nellore Fish Curry', 390], ['Prawns Masala', 360], ['Egg Curry', 220]] },
  ] },
  { chapter: 'Indian breads', telugu: 'రొట్టెలు', groups: [
    { name: 'Veg', veg: true, items: [['Pulka', 30], ['Roti', 30], ['Naan', 45], ['Butter Naan', 55], ['Garlic Naan', 55], ['Paneer Parota', 100], ['Kulcha', 60], ['Rumali Roti', 50]] },
    { name: 'Non-veg', veg: false, items: [['Egg Naan', 70], ['Chicken Keema Naan', 100], ['Mutton Keema Naan', 160]] },
  ] },

  { chapter: 'Rice and noodles', telugu: 'అన్నం', img: `${I}/rice.jpg`, groups: [
    { name: 'Veg rice specials', veg: true, items: [['Jeera Rice', 199], ['Dal Rice', 150], ['Sambar Rice SPL', 199], ['Curd Rice', 120], ['SPL Curd Rice', 150]] },
    { name: 'Non-veg rice specials', veg: false, items: [['Chicken Sambar Rice', 250]] },
  ] },
  { chapter: 'Rice and noodles', telugu: 'అన్నం', img: `${I}/noodles.jpg`, groups: [] },
  { chapter: 'Rice and noodles', telugu: 'అన్నం', groups: [
    { name: 'Chinese veg', veg: true, items: [['Veg Fried Rice', 200], ['Mushroom Fried Rice', 200], ['Paneer Fried Rice', 220], ['Veg Mix Fried Rice', 220], ['Schezwan Veg Fried Rice', 220], ['Veg Noodles', 200], ['Paneer Noodles', 220], ['Paneer Schezwan Noodles', 220], ['Mushroom Noodles', 220]] },
  ] },
  { chapter: 'Rice and noodles', telugu: 'అన్నం', groups: [
    { name: 'Chinese non-veg', veg: false, items: [['Chicken Fried Rice', 250], ['Schezwan Chicken Fried Rice', 260], ['Chilli Garlic Chicken Fried Rice', 260], ['Mix Fried Rice', 270], ['Egg Fried Rice', 200], ['Chicken Noodles', 250], ['Schezwan Chicken Noodles', 270], ['Chilli Garlic Chicken Noodles', 260], ['Egg Noodles', 200]] },
  ] },

  { chapter: 'Beverages', telugu: 'పానీయాలు', img: `${I}/drinks.jpg`, groups: [
    { name: 'Mocktails', veg: true, items: [['Coconut Kiss', 190], ['Sunrise Mocktail', 190], ['Blue Curacao Mocktail', 190], ['Pineapple Mocktail', 190], ['Orange Mocktail', 190], ['Cinderella', 200], ['Strawberry Mocktail', 190]] },
  ] },
  { chapter: 'Beverages', telugu: 'పానీయాలు', img: '/assets/images/plates/mojito.jpg', groups: [
    { name: 'Mojito', veg: true, items: [['Passion Fruit', 140], ['Strawberry', 140], ['Orange', 140], ['Pineapple', 140], ['Grapes', 140]] },
  ] },
  { chapter: 'Beverages', telugu: 'పానీయాలు', groups: [
    { name: 'Tea and coffee', veg: true, items: [['Tea', 25], ['Masala Tea', 40], ['Lemon Tea', 25], ['Mint Tea', 25], ['Ginger Tea', 25], ['Honey Tea', 30], ['Coffee', 35], ['Boost', 40], ['Horlicks', 40], ['Badam Milk', 50]] },
  ] },
  { chapter: 'Beverages', telugu: 'పానీయాలు', groups: [
    { name: 'Fresh juice', veg: true, items: [['Apple', 120], ['Pineapple', 100], ['Watermelon', 90], ['Muskmelon', 90], ['Sweet Lime Juice', 90], ['Grapes', 100], ['Mango', 90], ['Orange', 100], ['Pomegranate', 150], ['SPL Juice Grapes', 150]] },
  ] },

  { chapter: 'See you soon', telugu: 'విందు', img: `${I}/tandoori.jpg`, groups: [] },
];
