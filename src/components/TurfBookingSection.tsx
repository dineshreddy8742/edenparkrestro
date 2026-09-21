import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Clock, 
  Sun, 
  Moon, 
  Phone, 
  ShieldCheck, 
  MapPin, 
  Sparkles, 
  CheckCircle2, 
  Car, 
  Zap, 
  Coffee 
} from 'lucide-react';

export interface TurfBooking {
  id: string;
  createdAt: string;
  date: string;
  sport: string;
  court: string;
  startHour: number;
  durationHours: number;
  endHour: number;
  startLabel: string;
  endLabel: string;
  timeRange: string;
  name: string;
  phone: string;
  players: string;
  notes: string;
  total: number;
  paymentId: string;
  status: "confirmed" | "cancelled";
}

export const TurfBookingSection: React.FC = () => {
  const sports = [
    {
      id: 'cricket',
      title: 'Box Cricket Arena',
      badge: 'Most Popular',
      icon: '🏏',
      desc: 'High-octane box cricket with professional 50mm FIFA-grade turf grass, fully enclosed boundary netting, and pitch markings.',
      features: [
        'Complimentary English Willow & Kashmir Bats',
        'Tennis & Leather balls provided free',
        'High-mast flicker-free LED floodlights',
        'Seating dugout for team players & spectators'
      ],
      tagColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'football',
      title: '5v5 Football Turf',
      badge: 'Fast Paced',
      icon: '⚽',
      desc: 'Fast, intense 5-a-side matches with regulation goalposts, high-density shock-absorbing grass, and all-weather traction.',
      features: [
        'Standard 5v5 all-weather goalposts',
        'Impact-cushioned 50mm AstroTurf',
        'Wide perimeter netting for non-stop play',
        'Tournament-ready dimensions'
      ],
      tagColor: 'bg-teal-500/20 text-teal-400 border-teal-500/30'
    }
  ];

  const amenities = [
    { icon: <Zap className="w-4 h-4 text-emerald-400" />, title: 'High-Mast LEDs', desc: 'Day & Night floodlights' },
    { icon: <Trophy className="w-4 h-4 text-emerald-400" />, title: 'Free Sports Kit', desc: 'Bats, balls & gear' },
    { icon: <Car className="w-4 h-4 text-emerald-400" />, title: 'Free Parking', desc: '50+ vehicle space' },
    { icon: <Coffee className="w-4 h-4 text-emerald-400" />, title: 'Café & Refreshments', desc: 'Juices, snacks & water' }
  ];

  const whatsappMessage = encodeURIComponent("Hi, I would like to book a Turf slot at The Eden Park Turf Arena.");

  return (
    <div id="turf" className="max-w-7xl mx-auto px-4 sm:px-6">
      {/* Hero Header Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "100px" }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="text-center max-w-3xl mx-auto mb-10"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
          <Trophy className="w-3.5 h-3.5" /> Chittoor's Premier Sports Destination
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
          The Eden Park <span className="text-emerald-400">Turf Arena</span>
        </h2>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          Chittoor's premier FIFA-grade 50mm AstroTurf on the Bangalore–Tirupati Highway. 
          Ready for box cricket tournaments, 5v5 football matches, and daily practice sessions.
        </p>
      </motion.div>

      {/* Main Sports Showcase Grid (Cricket & Football) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {sports.map((sport) => (
          <motion.div
            key={sport.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "100px" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-[#121915] border border-emerald-900/40 rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-emerald-500/40 transition-all shadow-xl relative overflow-hidden group"
          >
            {/* Top Row: Icon & Tag */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-4xl sm:text-5xl">{sport.icon}</span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${sport.tagColor}`}>
                  {sport.badge}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
                {sport.title}
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-6">
                {sport.desc}
              </p>

              {/* Feature Points */}
              <div className="space-y-2.5 mb-6">
                {sport.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Action Button per Card */}
            <div className="pt-4 border-t border-white/10">
              <a
                href="tel:+919603308999"
                className="w-full py-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call to Book {sport.title}</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pricing & Timing Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "100px" }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="bg-gradient-to-r from-[#121915] via-[#16241e] to-[#121915] border border-emerald-500/30 rounded-3xl p-6 sm:p-8 mb-10 shadow-2xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Timings & Rates */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs text-gray-300">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span className="font-semibold text-white">Open Daily: 06:00 AM – 10:00 PM</span>
            </div>
            
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Transparent Hourly Turf Pricing
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm">
              Standard pricing across all sports. Complimentary cricket equipment included with every booking.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-4 rounded-2xl bg-white/5 border border-amber-500/30 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase mb-0.5">
                    <Sun className="w-3.5 h-3.5" /> Day Slots
                  </div>
                  <div className="text-[11px] text-gray-400">06:00 AM – 06:00 PM</div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-white">₹600</span>
                  <span className="text-xs text-gray-400"> / hr</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-emerald-500/40 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase mb-0.5">
                    <Moon className="w-3.5 h-3.5" /> Night Floodlights
                  </div>
                  <div className="text-[11px] text-gray-400">06:00 PM – 10:00 PM</div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-emerald-400">₹700</span>
                  <span className="text-xs text-gray-400"> / hr</span>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Booking Call Card */}
          <div className="lg:col-span-5 bg-[#0a0f0d] rounded-2xl p-6 border border-emerald-500/30 text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">
              To Book Turf Slot
            </span>
            <div className="text-lg sm:text-xl font-black text-white">
              Connect With Us Directly
            </div>
            <p className="text-xs text-gray-400">
              Call us directly to check slot availability and lock in your match timing instantly.
            </p>

            <a
              href="tel:+919603308999"
              className="w-full py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-emerald-950/60 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Phone className="w-4 h-4" />
              <span>Call Turf: +91 96033 08999</span>
            </a>

            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <a
                href={`https://wa.me/919603308999?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2.5 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/40 text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
              >
                <span>WhatsApp Booking</span>
              </a>
              <a
                href="tel:+919603304999"
                className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+91 96033 04999</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Amenities Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {amenities.map((item, idx) => (
          <div 
            key={idx} 
            className="p-4 rounded-2xl bg-[#121915] border border-white/10 text-center space-y-1 hover:border-emerald-500/30 transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-2">
              {item.icon}
            </div>
            <div className="text-xs sm:text-sm font-bold text-white">{item.title}</div>
            <div className="text-[11px] text-gray-400">{item.desc}</div>
          </div>
        ))}
      </div>

      {/* Location & Highway Note */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#121915] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-300">
        <div className="flex items-center gap-2.5 text-center sm:text-left">
          <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Located inside <strong>The Eden Park Campus</strong>, Bangalore–Tirupati Highway, Patnam, Chittoor.</span>
        </div>
        <div className="flex items-center gap-2 text-emerald-400 font-semibold shrink-0">
          <ShieldCheck className="w-4 h-4" />
          <span>Pay at Turf on Arrival</span>
        </div>
      </div>
    </div>
  );
};
