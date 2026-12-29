import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Phone, Plus } from 'lucide-react';
import { EASE, RollTitle, WhatsAppIcon } from './shared';
import { OrderLine, orderTotal, rupees, whatsappLink } from './tableMenu';

const SLOTS = [['12:00', '12:00 PM'], ['13:00', '1:00 PM'], ['14:00', '2:00 PM'], ['19:00', '7:00 PM'], ['19:45', '7:45 PM'], ['20:30', '8:30 PM'], ['21:15', '9:15 PM'], ['22:00', '10:00 PM']];
const SEATS = ['Garden gazebo', 'AC dining hall', 'Celebration lawn', 'Turf lounge'];

const Choice: React.FC<{ on: boolean; onClick: () => void; disabled?: boolean; children: React.ReactNode; className?: string }> = ({ on, className = '', ...rest }) => (
  <button
    type="button"
    aria-pressed={on}
    className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${on ? 'bg-[#F7B52C] text-[#1A1613]' : 'bg-white/10 hover:bg-white/20'} ${className}`}
    {...rest}
  />
);

export const BookTable: React.FC<{ lines: OrderLine[] }> = ({ lines }) => {
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  }), []);
  const past = (dayIndex: number, slot: string) => {
    if (dayIndex !== 0) return false;
    const now = new Date();
    const [h, m] = slot.split(':').map(Number);
    return h * 60 + m <= now.getHours() * 60 + now.getMinutes();
  };

  // Late at night, when no slot is left today, start on tomorrow.
  const [day, setDay] = useState(() => (past(0, '22:00') ? 1 : 0));
  const [slot, setSlot] = useState(() => (past(0, '22:00') || !past(0, '20:30') ? '20:30' : '22:00'));
  const [seat, setSeat] = useState(SEATS[0]);
  const [guests, setGuests] = useState(4);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<{ field: 'name' | 'phone' | 'slot'; text: string } | null>(null);
  const [sent, setSent] = useState(false);

  const dateLabel = days[day].toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  const slotLabel = SLOTS.find(([v]) => v === slot)![1];
  const total = orderTotal(lines);

  const pickDay = (i: number) => {
    setDay(i);
    if (past(i, slot)) setSlot(SLOTS.find(([v]) => !past(i, v))?.[0] ?? slot);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
    if (past(day, slot)) return setError({ field: 'slot', text: 'That time has passed. Pick a later one.' });
    if (!name.trim()) return setError({ field: 'name', text: 'Tell us the name for the table.' });
    if (!/^[6-9]\d{9}$/.test(digits)) return setError({ field: 'phone', text: 'Enter a 10-digit mobile number.' });
    setError(null);
    const order = lines.length
      ? `\n\nPlease have ready:\n${lines.map((l) => `${l.qty} x ${l.dish.item.name}`).join('\n')}\nMenu total: ${rupees(total)}`
      : '';
    window.open(
      whatsappLink(`Hi Eden Park, I would like to book a table.\nName: ${name.trim()}\nPhone: ${digits}\nDate: ${dateLabel}\nTime: ${slotLabel}\nGuests: ${guests}\nSeating: ${seat}${order}`),
      '_blank',
      'noopener',
    );
    setSent(true);
  };

  const label = 'mb-2 block text-sm font-semibold text-white/85';
  const input = 'w-full rounded-xl border-2 border-white/20 bg-white/10 px-4 py-2.5 text-white placeholder-white/55 outline-none focus:border-[#F7B52C]';

  return (
    <section id="book" className="scroll-mt-16 bg-[#FBF3E0] px-3 py-16 sm:px-5 lg:py-24">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 overflow-hidden rounded-[28px] bg-[#7C1D10] text-white shadow-[0_30px_60px_rgba(90,20,10,0.3)] sm:rounded-[36px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
        <div className="relative flex min-h-[400px] items-end p-4 sm:p-6">
          <img src="/assets/images/hero-slide-5.jpg" alt="Fairy lights over the lawn and entrance arch at dusk" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          {/* The ticket fills in as the guest chooses */}
          <motion.div
            className="relative w-full rounded-2xl bg-[#FFFBF0] p-5 text-[#241E19] shadow-2xl"
            initial={{ y: 60, rotate: -3 }} whileInView={{ y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }}
          >
            <p className="text-sm font-semibold text-[#6B5E50]">Your table</p>
            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
              {[['Date', dateLabel], ['Time', slotLabel], ['Guests', String(guests)], ['Seating', seat]].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-[#6B5E50]">{k}</dt>
                  <motion.dd key={v} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-poster text-lg leading-tight">{v}</motion.dd>
                </div>
              ))}
            </dl>
            {lines.length > 0 && (
              <p className="mt-3 border-t border-dashed border-[#C9B27F] pt-3 text-sm leading-relaxed text-[#5B4F43]">
                <strong className="text-[#A32A14]">{rupees(total)}</strong> {lines.map((l) => `${l.qty} × ${l.dish.item.name}`).join(', ')}
              </p>
            )}
          </motion.div>
        </div>

        <form onSubmit={submit} noValidate className="min-w-0 p-6 sm:p-10">
          <RollTitle lines={[<>Book a <span className="text-[#F7B52C]">table</span></>]} className="text-5xl sm:text-6xl" />

          <div className="mt-6">
            <span className={label}>Day</span>
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {days.map((d, i) => (
                <Choice key={i} on={day === i} onClick={() => pickDay(i)} disabled={i === 0 && past(0, '22:00')} className="min-w-[4.2rem] shrink-0">
                  <span className="block text-xs font-medium">{i === 0 ? 'Today' : d.toLocaleDateString('en-IN', { weekday: 'short' })}</span>
                  <span className="block font-poster text-xl font-normal">{d.getDate()}</span>
                </Choice>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <span className={label}>Time</span>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {SLOTS.map(([v, text]) => <Choice key={v} on={slot === v} onClick={() => setSlot(v)} disabled={past(day, v)}>{text}</Choice>)}
            </div>
            {error?.field === 'slot' && <p role="alert" className="mt-2 text-sm font-semibold text-[#FFD98A]">{error.text}</p>}
          </div>

          <div className="mt-5">
            <span className={label}>Seating</span>
            <div className="grid grid-cols-2 gap-2">
              {SEATS.map((s) => <Choice key={s} on={seat === s} onClick={() => setSeat(s)}>{s}</Choice>)}
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-[auto_1fr_1fr]">
            <div>
              <span className={label}>Guests</span>
              <div className="flex w-fit items-center rounded-xl bg-white/10">
                <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} aria-label="Fewer guests" className="grid h-12 w-11 place-items-center"><Minus className="h-4 w-4" /></button>
                <span className="w-7 text-center font-poster text-xl" aria-live="polite">{guests}</span>
                <button type="button" onClick={() => setGuests((g) => Math.min(60, g + 1))} aria-label="More guests" className="grid h-12 w-11 place-items-center"><Plus className="h-4 w-4" /></button>
              </div>
            </div>
            <label className="block">
              <span className={label}>Name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={error?.field === 'name'} className={input} placeholder="Your name" />
              {error?.field === 'name' && <span role="alert" className="mt-1.5 block text-sm font-semibold text-[#FFD98A]">{error.text}</span>}
            </label>
            <label className="block">
              <span className={label}>Mobile</span>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" aria-invalid={error?.field === 'phone'} className={input} placeholder="10 digits" />
              {error?.field === 'phone' && <span role="alert" className="mt-1.5 block text-sm font-semibold text-[#FFD98A]">{error.text}</span>}
            </label>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button type="submit" className="flex items-center gap-3 rounded-full bg-[#F7B52C] px-7 py-3.5 text-sm font-bold text-[#1A1613] transition-transform hover:scale-[1.03] active:scale-95">
              <WhatsAppIcon className="h-5 w-5" /> Request on WhatsApp
            </button>
            <a href="tel:+919603308999" className="flex items-center gap-2 text-sm font-bold underline-offset-4 hover:underline"><Phone className="h-4 w-4" /> Or call us</a>
          </div>
          <p className="mt-4 text-sm text-white/80" role="status">
            {sent ? 'WhatsApp opened with your details. Press send there, and we will reply to confirm.' : 'This opens WhatsApp with your details filled in. Your table is booked once we reply.'}
          </p>
        </form>
      </div>
    </section>
  );
};
