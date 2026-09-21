import React from 'react';
import { TurfBookingSection } from '../components/TurfBookingSection';
import { ArrowLeft, Phone } from 'lucide-react';

interface TurfPageProps {
  onBackToHome: () => void;
}

export const TurfPage: React.FC<TurfPageProps> = ({ onBackToHome }) => {
  return (
    <div className="min-h-screen bg-[#0a0f0d] text-gray-200 pt-20 sm:pt-24 pb-16">
      
      {/* Top Header Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#121915] border border-emerald-900/40 shadow-xl">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-bold border border-white/10 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-emerald-400" />
              <span>← Back to Home</span>
            </button>
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-white/10">
              <div className="w-7 h-7 rounded-full overflow-hidden border border-gold-400 bg-black shrink-0 shadow-xs">
                <img src="/assets/images/logo.png" alt="The Eden Park" className="w-full h-full object-cover" />
              </div>
              <span className="font-serif font-black text-xs sm:text-sm text-gold-400 tracking-wider">THE EDEN PARK</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="hidden sm:inline text-gray-400">Direct Booking & Inquiries</span>
            <a
              href="tel:+919603308999"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 font-bold hover:bg-emerald-600/30 transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Turf: +91 96033 08999</span>
            </a>
          </div>
        </div>
      </div>

      {/* Turf Section (Box Cricket, Football, Pricing, Amenities, Call/WhatsApp CTA) */}
      <TurfBookingSection />
    </div>
  );
};
