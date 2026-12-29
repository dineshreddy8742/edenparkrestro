/** Turf price per hour in rupees. Change the amounts here; every page and message uses them. */
export const TURF_DAYS = {
  weekday: { label: 'Mon to Thu', full: 'Monday to Thursday', day: 450, night: 550 },
  weekend: { label: 'Fri to Sun', full: 'Friday to Sunday', day: 600, night: 700 },
} as const;

export type TurfDays = keyof typeof TURF_DAYS;
export const TURF_DAY_KEYS = Object.keys(TURF_DAYS) as TurfDays[];

export const turfPrice = (days: TurfDays, night: boolean) => `₹${TURF_DAYS[days][night ? 'night' : 'day']}`;

/** Which price applies today, by the date in India. */
export const turfDaysToday = (now = new Date()): TurfDays => {
  const day = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Asia/Kolkata' }).format(now);
  return ['Fri', 'Sat', 'Sun'].includes(day) ? 'weekend' : 'weekday';
};

export const turfMessage = (days: TurfDays, night: boolean, sport?: string) =>
  `Hi, I would like to book the turf at The Eden Park.${sport ? `\nSport: ${sport}` : ''}\nDay: ${TURF_DAYS[days].full}\nTime: ${night ? 'Night (6 PM to 10 PM)' : 'Day (6 AM to 6 PM)'}, ${turfPrice(days, night)} per hour\nPlease share the free slots.`;
