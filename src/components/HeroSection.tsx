import { useRef, useState, type CSSProperties, type MouseEvent } from 'react';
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

const PLANKTON = [
  { left: '12%', bottom: '18%', size: 3, duration: '14s', delay: '0s' },
  { left: '24%', bottom: '32%', size: 2.5, duration: '17s', delay: '2s' },
  { left: '38%', bottom: '14%', size: 3.5, duration: '15s', delay: '4s' },
  { left: '47%', bottom: '28%', size: 2, duration: '19s', delay: '1s' },
  { left: '58%', bottom: '10%', size: 3, duration: '16s', delay: '3.5s' },
  { left: '71%', bottom: '24%', size: 2.5, duration: '13s', delay: '5s' },
  { left: '82%', bottom: '16%', size: 3.5, duration: '18s', delay: '2.2s' },
  { left: '91%', bottom: '30%', size: 2, duration: '15s', delay: '6s' },
];

const SUNBEAMS = [
  { left: '14%', width: '110px', duration: '11s', delay: '0s' },
  { left: '36%', width: '150px', duration: '14s', delay: '-3s' },
  { left: '60%', width: '120px', duration: '12.5s', delay: '-5s' },
  { left: '80%', width: '95px', duration: '13.5s', delay: '-2s' },
];

const SCHOOL_FISH = [
  { x: 0, y: 8, scale: 1, color: '#67E8F9', stripe: '#FDE68A' },
  { x: 28, y: 0, scale: 0.86, color: '#38BDF8', stripe: '#FFFFFF' },
  { x: 34, y: 20, scale: 0.92, color: '#7DD3FC', stripe: '#FDBA74' },
  { x: 60, y: 11, scale: 0.78, color: '#A5F3FC', stripe: '#FFFFFF' },
];

interface WaterRipple {
  id: number;
  x: number;
  y: number;
}

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);
  const [ripples, setRipples] = useState<WaterRipple[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const rippleIdRef = useRef(0);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--px', `${(nx * 18).toFixed(2)}px`);
    el.style.setProperty('--py', `${(ny * 12).toFixed(2)}px`);
  };

  const handleMouseLeave = () => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0px');
    el.style.setProperty('--py', '0px');
  };

  const handleSectionClick = (e: MouseEvent<HTMLElement>) => {
    // Only spawn decorative water ripple when clicking open background areas
    if ((e.target as HTMLElement).closest('a, button')) return;
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const id = ++rippleIdRef.current;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRipples((prev) => [...prev.slice(-4), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1300);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleSectionClick}
      className="relative min-h-[92vh] sm:min-h-[680px] flex items-center overflow-hidden bg-[#0B4B6B]"
    >
      {/* Background Photography with subtle parallax */}
      {!imgFailed && (
        <img
          src={ASSETS.heroAquarium}
          alt="Illuminated panoramic custom aquarium filled with vibrant tropical fish"
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setImgFailed(true)}
          style={{ '--p-factor': '-0.35' } as CSSProperties}
          className="parallax-layer absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] object-cover object-center brightness-115 saturate-110"
        />
      )}

      {/* Bright sunlit aqua caustic shimmer */}
      <div
        className="caustic-glow absolute -top-24 left-1/4 w-[60vw] h-[60vw] max-w-[820px] max-h-[820px] rounded-full bg-radial from-[#67E8F9]/34 via-[#38BDF8]/18 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Moving Sunbeam Light Rays */}
      <div
        className="parallax-layer absolute inset-0 pointer-events-none overflow-hidden"
        style={{ '--p-factor': '0.55' } as CSSProperties}
        aria-hidden="true"
      >
        {SUNBEAMS.map((ray, idx) => (
          <div
            key={idx}
            className="sunbeam-ray absolute -top-12 h-[88%] bg-gradient-to-b from-[#E0F7FF]/55 via-[#67E8F9]/18 to-transparent blur-md"
            style={
              {
                left: ray.left,
                width: ray.width,
                '--ray-duration': ray.duration,
                '--ray-delay': ray.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Lighter ocean-aqua scrim preserving readable contrast on white text */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0A3F5F]/78 via-[#10668E]/46 to-[#22D3EE]/12"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0A3F5F]/55 via-transparent to-[#0E5A7F]/25"
        aria-hidden="true"
      />

      {/* Swaying Aquatic Plants / Kelp Silhouettes */}
      <div
        className="parallax-layer absolute inset-x-0 bottom-0 h-44 sm:h-56 pointer-events-none overflow-hidden z-[4]"
        style={{ '--p-factor': '0.45' } as CSSProperties}
        aria-hidden="true"
      >
        {/* Left cluster */}
        <svg
          viewBox="0 0 140 220"
          fill="none"
          className="kelp-sway absolute -bottom-2 left-[1%] sm:left-[3%] w-24 sm:w-32 h-auto opacity-38"
          style={{ '--kelp-duration': '7.5s', '--kelp-delay': '0s' } as CSSProperties}
        >
          <path
            d="M35 220 C22 175, 48 135, 30 90 C18 60, 38 30, 32 8 C46 28, 38 62, 52 92 C66 125, 42 172, 50 220 Z"
            fill="#0E7490"
          />
          <path
            d="M68 220 C58 180, 82 145, 70 100 C60 66, 78 42, 74 22 C88 44, 78 72, 92 104 C104 138, 76 178, 86 220 Z"
            fill="#0891B2"
            fillOpacity="0.85"
          />
          <path
            d="M96 220 C90 190, 112 162, 102 128 C96 106, 108 82, 106 66 C118 88, 112 114, 120 134 C128 164, 106 192, 112 220 Z"
            fill="#14B8A6"
            fillOpacity="0.7"
          />
        </svg>

        {/* Right cluster */}
        <svg
          viewBox="0 0 150 220"
          fill="none"
          className="kelp-sway absolute -bottom-2 right-[2%] sm:right-[4%] w-28 sm:w-36 h-auto opacity-36"
          style={{ '--kelp-duration': '8.5s', '--kelp-delay': '-2.5s' } as CSSProperties}
        >
          <path
            d="M42 220 C32 178, 56 140, 44 96 C34 62, 52 38, 48 16 C62 40, 52 72, 66 102 C78 134, 52 176, 60 220 Z"
            fill="#14B8A6"
            fillOpacity="0.72"
          />
          <path
            d="M78 220 C68 172, 96 130, 80 82 C68 48, 88 22, 84 4 C100 26, 90 58, 104 88 C118 122, 90 168, 98 220 Z"
            fill="#0E7490"
          />
          <path
            d="M112 220 C104 185, 128 156, 118 122 C110 98, 124 72, 120 56 C134 78, 126 108, 134 128 C142 158, 120 188, 126 220 Z"
            fill="#0891B2"
            fillOpacity="0.82"
          />
        </svg>
      </div>

      {/* Animated Swimming Fish & Tiny School */}
      <div
        className="parallax-layer absolute inset-0 pointer-events-none overflow-hidden z-[5]"
        style={{ '--p-factor': '0.9' } as CSSProperties}
        aria-hidden="true"
      >
        {/* Featured vibrant tropical fish swimming left to right */}
        <div
          className="fish-swim-right absolute top-[28%] sm:top-[30%] left-0"
          style={
            {
              '--fish-duration': '22s',
              '--fish-delay': '0s',
            } as CSSProperties
          }
        >
          <svg
            width="108"
            height="62"
            viewBox="0 0 108 62"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-20 sm:w-28 h-auto drop-shadow-[0_6px_14px_rgba(4,24,42,0.28)]"
          >
            <defs>
              <linearGradient id="heroFishBody" x1="18" y1="12" x2="96" y2="50" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="48%" stopColor="#FB923C" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
              <linearGradient id="heroFishTail" x1="0" y1="8" x2="36" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <g className="fish-tail">
              <path
                d="M34 31C22 21 12 12 4 10C9 21 11 26 11 31C11 36 9 41 4 52C12 50 22 41 34 31Z"
                fill="url(#heroFishTail)"
              />
            </g>
            <path
              d="M42 19C49 7 66 5 76 15C65 18 52 19 42 19Z"
              fill="#FDBA74"
              fillOpacity="0.8"
            />
            <path
              d="M44 43C51 53 64 55 72 47C61 44 52 43 44 43Z"
              fill="#FDBA74"
              fillOpacity="0.72"
            />
            <path
              d="M31 31C39 17 58 12 78 18C88 21 96 26 101 31C96 36 88 41 78 44C58 50 39 45 31 31Z"
              fill="url(#heroFishBody)"
            />
            <path
              d="M52 16C48 25 48 37 52 46C55 45 58 44 60 43C56 35 56 27 60 19C58 18 55 17 52 16Z"
              fill="#FFF7ED"
              fillOpacity="0.88"
            />
            <path
              d="M72 17C69 26 69 36 72 45C75 44 77 43 79 42C76 35 76 27 79 20C77 19 75 18 72 17Z"
              fill="#FFF7ED"
              fillOpacity="0.8"
            />
            <path
              d="M64 32C58 34 55 39 58 42C63 40 66 36 64 32Z"
              fill="#FFEDD5"
              fillOpacity="0.65"
            />
            <circle cx="85.5" cy="27.5" r="3.4" fill="#06243D" />
            <circle cx="86.6" cy="26.4" r="1.2" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Smaller delicate aqua fish swimming right to left */}
        <div
          className="fish-swim-left absolute bottom-[24%] left-0"
          style={
            {
              '--fish-duration': '28s',
              '--fish-delay': '-9s',
            } as CSSProperties
          }
        >
          <svg
            width="68"
            height="38"
            viewBox="0 0 68 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-12 sm:w-16 h-auto opacity-85"
          >
            <g className="fish-tail">
              <path
                d="M21 19C14 13 8 8 3 6C6 13 7 16 7 19C7 22 6 25 3 32C8 30 14 25 21 19Z"
                fill="#A5F3FC"
                fillOpacity="0.8"
              />
            </g>
            <path
              d="M19 19C25 10 38 7 51 11C57 13 62 16 65 19C62 22 57 25 51 27C38 31 25 28 19 19Z"
              fill="#38BDF8"
              fillOpacity="0.9"
            />
            <path
              d="M36 9C33 15 33 23 36 29C40 28 43 27 45 25C42 21 42 17 45 13C43 11 40 10 36 9Z"
              fill="#E0F2FE"
              fillOpacity="0.85"
            />
            <circle cx="55" cy="17" r="2.2" fill="#06243D" />
            <circle cx="55.7" cy="16.3" r="0.8" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Tiny synchronized school of 4 fish */}
        <div
          className="fish-school-swim absolute top-[18%] sm:top-[20%] left-0"
          style={
            {
              '--school-duration': '26s',
              '--school-delay': '-12s',
            } as CSSProperties
          }
        >
          <svg
            width="104"
            height="46"
            viewBox="0 0 104 46"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-20 sm:w-28 h-auto opacity-85"
          >
            {SCHOOL_FISH.map((f, i) => (
              <g key={i} transform={`translate(${f.x}, ${f.y}) scale(${f.scale})`}>
                <g className="fish-tail">
                  <path d="M10 10L2 5L4 10L2 15L10 10Z" fill={f.stripe} fillOpacity="0.85" />
                </g>
                <path
                  d="M9 10C13 4 21 3 28 6C31 7 33 9 35 10C33 11 31 13 28 14C21 17 13 16 9 10Z"
                  fill={f.color}
                />
                <circle cx="29.5" cy="9" r="1.2" fill="#06243D" />
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Gentle Floating Plankton / Glowing Micro-Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[6]" aria-hidden="true">
        {PLANKTON.map((p, i) => (
          <span
            key={i}
            className="plankton-drift absolute rounded-full bg-[#E0F7FF] shadow-[0_0_8px_rgba(165,243,252,0.85)]"
            style={
              {
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                '--plankton-duration': p.duration,
                '--plankton-delay': p.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Subtle Rising Bubbles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[6]" aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className="bubble-rise absolute -bottom-6 rounded-full border border-white/45 bg-[#A5F3FC]/25"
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

      {/* Interactive Click/Tap Water Ripples */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[7]" aria-hidden="true">
        {ripples.map((r) => (
          <span
            key={r.id}
            style={{ left: r.x, top: r.y }}
            className="water-ripple absolute w-14 h-14 rounded-full border border-[#A5F3FC]/75"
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
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold rounded-lg bg-[#C8A24D] text-[#04182A] hover:bg-[#D9B86C] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CF95] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B4B6B]"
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
      <div className="absolute bottom-0 inset-x-0 pointer-events-none leading-none z-[8]" aria-hidden="true">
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
