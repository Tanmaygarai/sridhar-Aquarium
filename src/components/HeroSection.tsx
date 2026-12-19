import { useState, type CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/storeData';
import { getGeneralWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

const BUBBLES = [
  { left: '8%', size: 8, duration: '14s', delay: '0s' },
  { left: '19%', size: 5, duration: '18s', delay: '3s' },
  { left: '34%', size: 10, duration: '16s', delay: '5s' },
  { left: '52%', size: 6, duration: '13s', delay: '1.5s' },
  { left: '66%', size: 9, duration: '19s', delay: '4s' },
  { left: '78%', size: 5, duration: '15s', delay: '2.5s' },
  { left: '89%', size: 11, duration: '17s', delay: '6s' },
  { left: '94%', size: 6, duration: '12s', delay: '0.8s' },
];

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-[680px] flex items-center overflow-hidden bg-[#04182A]"
    >
      {/* Background Photography */}
      {!imgFailed && (
        <img
          src={ASSETS.heroAquarium}
          alt="Illuminated panoramic custom aquarium filled with vibrant tropical fish"
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
      )}

      {/* Subtle aqua light caustic shimmer */}
      <div
        className="caustic-glow absolute -top-24 left-1/4 w-[55vw] h-[55vw] max-w-[760px] max-h-[760px] rounded-full bg-radial from-[#22D3EE]/22 via-[#0284C7]/10 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Measured contrast scrim ensuring strong WCAG legibility on left */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#04182A]/95 via-[#06243D]/78 to-[#06243D]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#04182A]/90 via-transparent to-[#04182A]/45"
        aria-hidden="true"
      />

      {/* Subtle Rising Bubbles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className="bubble-rise absolute -bottom-6 rounded-full border border-white/35 bg-[#67E8F9]/15"
            style={
              {
                left: b.left,
                width: `${b.size}px`,
                height: `${b.size}px`,
                '--bubble-duration': b.duration,
                '--bubble-delay': b.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20 w-full">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#E6CF95] tracking-wide mb-5 flex items-center gap-2.5 flex-wrap">
            <span>Davangere, Karnataka</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span className="text-[#BAE6FD]">Delivery Available Across India</span>
          </p>

          <h1
            className="font-display text-white font-semibold tracking-tight leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)' }}
          >
            Bring Your Dream Aquarium to Life
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#D8EEF7] leading-relaxed max-w-xl">
            Discover Beautiful Aquarium Fish, Premium Tanks and Complete Aquarium Solutions.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold rounded-lg bg-[#C8A24D] text-[#04182A] hover:bg-[#D9B86C] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CF95] focus-visible:ring-offset-2 focus-visible:ring-offset-[#04182A]"
            >
              <span>Explore Our Collection</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold rounded-lg bg-white/10 text-white border border-white/30 backdrop-blur-sm hover:bg-white/20 transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Contact Us on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle wave bottom edge into pure white section */}
      <div className="absolute bottom-0 inset-x-0 pointer-events-none leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-8 sm:h-12 md:h-14"
          preserveAspectRatio="none"
        >
          <path
            d="M0 24C240 62 480 4 720 26C960 48 1200 6 1440 30V56H0V24Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
