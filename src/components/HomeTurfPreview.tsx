import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Clock, Sun, Moon, Phone, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface HomeTurfPreviewProps {
  onOpenTurfPage?: () => void;
}

export const HomeTurfPreview: React.FC<HomeTurfPreviewProps> = ({ onOpenTurfPage }) => {
  const whatsappMessage = encodeURIComponent("Hi, I would like to book a Turf slot at The Eden Park Turf Arena.");

  return (
    <section id="turf" className="py-12 sm:py-16 bg-[#0a0f0d] text-gray-200 relative overflow-hidden border-t border-emerald-900/30">
      {/* Subtle Radial Glow */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Banner Card */}
        <div className="bg-[#121915] border border-emerald-500/30 rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl overflow-hidden relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            {/* Left Column: Details & Features */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="lg:col-span-7 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <Trophy className="w-3.5 h-3.5" /> Chittoor Sports Landmark
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-300">
                  <Clock className="w-3.5 h-3.5 text-gray-400" /> Daily: 06:00 AM – 10:00 PM
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                The Eden Park <span className="text-emerald-400">Turf Arena</span>
              </h2>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl">
                Chittoor's premier FIFA-grade 50mm AstroTurf on the Bangalore–Tirupati Highway. 
                Equipped with high-mast LED floodlights, complimentary cricket kits, and 2 full-sized box pitches.
              </p>

              {/* Sports We Offer: Cricket & Football */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                  <span className="text-2xl">🏏</span>
                  <div>
                    <div className="text-sm font-bold text-white">Box Cricket Arena</div>
                    <div className="text-xs text-gray-400">Free bats, balls & full boundary netting</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                  <span className="text-2xl">⚽</span>
                  <div>
                    <div className="text-sm font-bold text-white">5v5 Football Turf</div>
                    <div className="text-xs text-gray-400">Regulation goalposts & impact turf</div>
                  </div>
                </div>
              </div>

              {/* Day & Night Price Badges */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="px-4 py-2 rounded-xl bg-amber-950/30 border border-amber-500/30 flex items-center gap-2">
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-xs text-amber-400 font-semibold">Day (6 AM - 6 PM):</span>
                  <span className="text-sm font-bold text-white">₹600 / hr</span>
                </div>

                <div className="px-4 py-2 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center gap-2">
                  <Moon className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-xs text-emerald-400 font-semibold">Night (6 PM - 10 PM):</span>
                  <span className="text-sm font-bold text-emerald-400">₹700 / hr</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Direct Call & WhatsApp Booking Card */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="lg:col-span-5 bg-[#0a0f0d] rounded-2xl p-5 sm:p-6 border border-emerald-500/30 space-y-4 text-center"
            >
              <div className="text-left space-y-1.5 border-b border-white/10 pb-4">
                <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider block">
                  Reserve Match Slots
                </span>
                <h3 className="text-lg font-bold text-white">
                  To Book Connect With Us
                </h3>
                <p className="text-xs text-gray-400">
                  Call or WhatsApp directly to confirm your cricket or football match timing instantly.
                </p>
              </div>

              <div className="space-y-2 text-left text-xs text-gray-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Court 1 & Court 2 Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Free English Willow & Kashmir Bats Included</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Pay at Turf on Arrival</span>
                </div>
              </div>

              {/* Main Call Turf CTA */}
              <a
                href="tel:+919603308999"
                className="w-full py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-emerald-950/60 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-4 h-4" />
                <span>Call Turf: +91 96033 08999</span>
              </a>

              <div className="flex flex-col sm:flex-row gap-2">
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

              <div className="text-[11px] text-gray-400 flex items-center justify-center gap-1.5 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Spot confirmation & zero advance booking fee</span>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};
