import React from 'react';
import { motion } from 'framer-motion';

const Chilli = ({ color }: { color: string }) => (
  <svg viewBox="0 0 60 24" className="w-full">
    <path d="M10 8C24 3 44 7 57 19C40 21 18 21 9 15Z" fill={color} />
    <path d="M14 9.5C26 7 38 9.500 48 14.500" stroke="#fff" strokeOpacity=".35" strokeWidth="1.600" fill="none" strokeLinecap="round" />
    <path d="M11 7.500C8 9 8 14 10 16L6 12.500L1 9.500L2 7.500L7 9.500Z" fill="#3F7A2A" />
  </svg>
);
const Leaf = () => (
  <svg viewBox="0 0 60 26" className="w-full">
    <path d="M2 14C16 -1 42 0 58 13C42 26 16 27 2 14Z" fill="#4C8B2F" />
    <path d="M4 14H54M18 14L25 7M18 14L25 20M31 14L38 7.500M31 14L38 19.500" stroke="#CFE6A8" strokeOpacity=".7" strokeWidth="1.200" fill="none" />
  </svg>
);
const Garlic = () => (
  <svg viewBox="0 0 30 34" className="w-full">
    <path d="M17 1C17 9 29 14 27 24C25 34 6 35 3 25C1 15 13 11 17 1Z" fill="#F6EBD3" />
    <path d="M16 9C12 17 11 25 14 31" stroke="#C9A97A" strokeWidth="1.300" fill="none" />
  </svg>
);
const Pepper = () => (
  <svg viewBox="0 0 20 20" className="w-full">
    <circle cx="10" cy="10" r="9" fill="#241A14" />
    <path d="M5 8C8 5 12 6 15 9" stroke="#7A6250" strokeWidth="1.400" fill="none" />
  </svg>
);

// angle (deg), reach (0-1 of the arm), size (% of the table), spin (deg)
const BITS: { el: React.ReactNode; angle: number; reach: number; size: number; spin: number }[] = [
  { el: <Chilli color="#D62F1B" />, angle: 172, reach: 1, size: 7.5, spin: 200 },
  { el: <Leaf />, angle: -62, reach: 0.95, size: 6, spin: -160 },
  { el: <Garlic />, angle: 205, reach: 0.9, size: 2.8, spin: 240 },
  { el: <Chilli color="#4B9A2E" />, angle: -28, reach: 1, size: 7, spin: -220 },
  { el: <Pepper />, angle: 232, reach: 0.95, size: 1.5, spin: 90 },
  { el: <Leaf />, angle: 148, reach: 0.95, size: 5.5, spin: 180 },
  { el: <Chilli color="#D62F1B" />, angle: 14, reach: 0.95, size: 6.5, spin: 260 },
  { el: <Pepper />, angle: -88, reach: 1, size: 1.700, spin: 60 },
  { el: <Garlic />, angle: -8, reach: 1.05, size: 2.500, spin: -200 },
  { el: <Pepper />, angle: 120, reach: 0.9, size: 1.400, spin: 90 },
  { el: <Leaf />, angle: 262, reach: 0.85, size: 5, spin: -120 },
];

/** Ingredients thrown out of the plate. Mount with a new `key` to replay. */
export const IngredientBurst: React.FC = () => (
  <>
    {BITS.map((bit, i) => (
      <div
        key={i}
        className="absolute left-1/2 top-1/2 h-0 w-[27%] origin-left"
        style={{ transform: `rotate(${bit.angle}deg)` }}
      >
        {/* The arm is the travel distance, so x in % scales with the table. */}
        <motion.div
          className="absolute inset-x-0 top-0"
          initial={{ x: '20%', opacity: 0 }}
          animate={{ x: ['20%', `${bit.reach * 88}%`, `${bit.reach * 100}%`], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 2.1,
            delay: 0.18 + i * 0.018,
            x: { duration: 2.1, delay: 0.18 + i * 0.018, times: [0, 0.35, 1], ease: 'easeOut' },
            opacity: { duration: 2.1, delay: 0.18 + i * 0.018, times: [0, 0.12, 0.65, 1] },
          }}
        >
          <motion.div
            style={{ width: `calc(var(--table) * ${bit.size / 100})` }}
            className="-translate-y-1/2 drop-shadow-[0_6px_5px_rgba(0,0,0,0.3)]"
            initial={{ rotate: 0, scale: 0.4 }}
            animate={{ rotate: bit.spin, scale: 1 }}
            transition={{ duration: 2, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {bit.el}
          </motion.div>
        </motion.div>
      </div>
    ))}
  </>
);
