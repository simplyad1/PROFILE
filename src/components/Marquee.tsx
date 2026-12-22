import { motion } from 'framer-motion';

const phrases = [
  'CUSTOM WEBSITES',
  'REACT & TYPESCRIPT',
  'MOBILE RESPONSIVE',
  'LIVE HOSTING SETUP',
  'ZERO CLUTTER',
  'FAST TURNAROUND',
];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {phrases.map((p) => (
        <span key={p} className="flex items-center">
          <span className="font-display whitespace-nowrap px-6 text-lg tracking-wide text-white sm:px-10 sm:text-2xl">
            {p}
          </span>
          <span className="text-lg text-acid sm:text-2xl">★</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-white/10 bg-charcoal py-4 sm:py-5">
      <div className="animate-marquee flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}
