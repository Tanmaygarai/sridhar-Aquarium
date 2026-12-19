import { ArtworkVariant } from '../data/storeData';

interface CategoryArtworkProps {
  variant: ArtworkVariant;
  className?: string;
}

/**
 * Bespoke architectural SVG visuals for equipment, botanical, pet-care, and
 * pan-India delivery slots, keeping the catalogue cohesive with generated photography.
 */
export function CategoryArtwork({ variant, className = 'w-full h-full' }: CategoryArtworkProps) {
  switch (variant) {
    case 'plants':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#062E35] via-[#0B4D4F] to-[#06243D] flex items-center justify-center ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id="plantGlow" cx="50%" cy="40%" r="55%">
                <stop offset="0%" stopColor="#34D399" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#06243D" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="url(#plantGlow)" />
            {/* Graceful botanical stems */}
            <g stroke="#A7F3D0" strokeWidth="1.4" fill="none" opacity="0.85">
              <path d="M120 300 C115 240, 95 190, 88 125" />
              <path d="M168 300 C172 225, 160 155, 175 82" />
              <path d="M225 300 C215 220, 238 148, 224 72" />
              <path d="M285 300 C292 238, 305 188, 316 130" />
            </g>
            {/* Translucent leaves */}
            <g fill="#10B981" fillOpacity="0.32" stroke="#6EE7B7" strokeWidth="1">
              <path d="M170 210 C130 198, 120 175, 138 158 C156 168, 168 185, 170 210 Z" />
              <path d="M171 175 C208 160, 214 134, 194 120 C178 134, 171 154, 171 175 Z" />
              <path d="M172 135 C135 120, 128 96, 148 84 C164 96, 171 116, 172 135 Z" />
              <path d="M224 220 C266 206, 276 178, 256 160 C238 175, 226 196, 224 220 Z" />
              <path d="M226 168 C192 150, 188 122, 208 108 C222 124, 226 146, 226 168 Z" />
              <path d="M224 120 C258 102, 266 76, 246 62 C230 78, 225 98, 224 120 Z" />
              <path d="M105 225 C68 212, 62 186, 82 172 C98 184, 105 204, 105 225 Z" />
              <path d="M294 232 C332 220, 340 192, 318 176 C302 190, 294 210, 294 232 Z" />
            </g>
            {/* Substrate contour line */}
            <path
              d="M0 264 Q110 248 210 268 T400 258 L400 300 L0 300 Z"
              fill="#04182A"
              opacity="0.7"
            />
            <circle cx="152" cy="92" r="3" fill="#E6CF95" opacity="0.7" />
            <circle cx="248" cy="136" r="2.2" fill="#A7F3D0" opacity="0.75" />
            <circle cx="195" cy="64" r="2.5" fill="#E6CF95" opacity="0.65" />
            <circle cx="272" cy="88" r="1.8" fill="#A7F3D0" opacity="0.6" />
          </svg>
        </div>
      );

    case 'filters':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#04182A] via-[#0B3556] to-[#085A7A] flex items-center justify-center ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="waterStream" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            {/* Concentric flow rings */}
            <circle cx="200" cy="150" r="110" stroke="#38BDF8" strokeWidth="0.75" strokeDasharray="4 6" opacity="0.28" fill="none" />
            <circle cx="200" cy="150" r="82" stroke="#22D3EE" strokeWidth="1" opacity="0.35" fill="none" />
            {/* Sleek architectural canister body */}
            <rect x="148" y="88" width="104" height="142" rx="16" fill="#06243D" stroke="#67E8F9" strokeWidth="1.5" strokeOpacity="0.75" />
            <rect x="142" y="76" width="116" height="22" rx="8" fill="#0B3556" stroke="#E6CF95" strokeWidth="1.25" strokeOpacity="0.85" />
            {/* Multi-stage media layers */}
            <rect x="164" y="114" width="72" height="20" rx="4" fill="#22D3EE" fillOpacity="0.22" stroke="#67E8F9" strokeOpacity="0.5" strokeWidth="1" />
            <rect x="164" y="144" width="72" height="24" rx="4" fill="#0284C7" fillOpacity="0.28" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1" />
            <rect x="164" y="178" width="72" height="32" rx="4" fill="#E6CF95" fillOpacity="0.16" stroke="#E6CF95" strokeOpacity="0.45" strokeWidth="1" />
            {/* Intake & outflow lines */}
            <path d="M174 76 L174 44 C174 34, 150 34, 150 44 L150 56" stroke="#22D3EE" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.8" />
            <path d="M226 76 L226 44 C226 34, 250 34, 250 44 L250 56" stroke="#E6CF95" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.85" />
            {/* Smooth flow arcs */}
            <path d="M30 190 Q100 160 148 180" stroke="url(#waterStream)" strokeWidth="2" fill="none" />
            <path d="M252 124 Q310 105 375 130" stroke="url(#waterStream)" strokeWidth="2" fill="none" />
            <circle cx="96" cy="172" r="2.8" fill="#67E8F9" opacity="0.7" />
            <circle cx="305" cy="116" r="2.8" fill="#E6CF95" opacity="0.75" />
          </svg>
        </div>
      );

    case 'accessories':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#072947] via-[#0B3D60] to-[#04182A] flex items-center justify-center ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="ledBeam" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#E6CF95" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#22D3EE" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#06243D" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Overhead light bar & beam */}
            <polygon points="100,66 300,66 355,260 45,260" fill="url(#ledBeam)" />
            <rect x="88" y="54" width="224" height="14" rx="7" fill="#0B3556" stroke="#E6CF95" strokeWidth="1.4" />
            <line x1="108" y1="68" x2="292" y2="68" stroke="#E6CF95" strokeWidth="2" opacity="0.85" />
            {/* Rimless tank outline */}
            <rect x="92" y="138" width="216" height="114" rx="8" fill="#06243D" fillOpacity="0.5" stroke="#67E8F9" strokeWidth="1.4" strokeOpacity="0.7" />
            {/* Aquascape silhouettes */}
            <path d="M112 248 L148 188 L178 214 L212 176 L262 248 Z" fill="#0B3556" opacity="0.85" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1" />
            <path d="M148 188 Q170 156 184 150" stroke="#E6CF95" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.8" />
            <circle cx="242" cy="176" r="12" fill="none" stroke="#22D3EE" strokeWidth="1.2" opacity="0.65" />
            <circle cx="242" cy="176" r="3" fill="#E6CF95" opacity="0.85" />
            <circle cx="136" cy="166" r="2.2" fill="#67E8F9" opacity="0.7" />
            <circle cx="164" cy="148" r="3" fill="#67E8F9" opacity="0.5" />
            <circle cx="272" cy="200" r="2" fill="#E6CF95" opacity="0.75" />
          </svg>
        </div>
      );

    case 'pets':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#EAF6FA] via-[#F4FAFC] to-[#DCEEF5] flex items-center justify-center ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <circle cx="200" cy="148" r="96" fill="#0891B2" fillOpacity="0.08" />
            <circle cx="200" cy="148" r="68" fill="none" stroke="#0891B2" strokeWidth="1" strokeOpacity="0.24" strokeDasharray="3 5" />
            {/* Minimal companion care emblem */}
            <g fill="none" stroke="#06243D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M132 184 C132 142, 162 118, 200 118 C238 118, 268 142, 268 184" opacity="0.85" />
              <path d="M118 184 L282 184" stroke="#0891B2" strokeWidth="2" />
              <path d="M150 202 C150 218, 174 226, 200 226 C226 226, 250 218, 250 202" stroke="#C8A24D" strokeWidth="1.8" />
            </g>
            {/* Friendly minimal paw print center */}
            <g fill="#0891B2" fillOpacity="0.75">
              <circle cx="176" cy="146" r="6" />
              <circle cx="192" cy="134" r="6" />
              <circle cx="210" cy="134" r="6" />
              <circle cx="226" cy="146" r="6" />
              <path d="M180 166 C180 156, 190 150, 201 150 C212 150, 222 156, 222 166 C222 174, 213 176, 201 176 C189 176, 180 174, 180 166 Z" />
            </g>
          </svg>
        </div>
      );

    case 'delivery':
    default:
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#06243D] via-[#0B3556] to-[#085E79] flex items-center justify-center ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 480 340" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id="routeGlow" cx="46%" cy="55%" r="48%">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#06243D" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="480" height="340" fill="url(#routeGlow)" />
            {/* Minimal subtle coordinate grid */}
            <g stroke="#67E8F9" strokeOpacity="0.09" strokeWidth="1">
              <line x1="0" y1="85" x2="480" y2="85" />
              <line x1="0" y1="170" x2="480" y2="170" />
              <line x1="0" y1="255" x2="480" y2="255" />
              <line x1="120" y1="0" x2="120" y2="340" />
              <line x1="240" y1="0" x2="240" y2="340" />
              <line x1="360" y1="0" x2="360" y2="340" />
            </g>
            {/* Insulated protective crate graphic */}
            <g transform="translate(172, 118)">
              <rect x="0" y="24" width="136" height="94" rx="10" fill="#04182A" fillOpacity="0.88" stroke="#E6CF95" strokeWidth="1.6" />
              <path d="M0 44 L136 44" stroke="#67E8F9" strokeWidth="1.2" strokeOpacity="0.55" />
              <path d="M68 24 L68 118" stroke="#E6CF95" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="4 4" />
              {/* Oxygenated aquatic wave inside box */}
              <path
                d="M20 82 Q44 68 68 82 T116 82"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="52" cy="68" r="3" fill="#67E8F9" opacity="0.85" />
              <circle cx="84" cy="62" r="2.2" fill="#E6CF95" opacity="0.9" />
              <circle cx="96" cy="70" r="1.8" fill="#67E8F9" opacity="0.7" />
              {/* Protective corner straps */}
              <path d="M18 14 L118 14 C128 14, 136 20, 136 24 L0 24 C0 20, 8 14, 18 14 Z" fill="#0B3556" stroke="#E6CF95" strokeWidth="1.3" />
            </g>
            {/* Pan-India dispatch route arcs radiating from Davangere hub */}
            <g fill="none" stroke="#67E8F9" strokeWidth="1.4" strokeDasharray="5 6" opacity="0.65">
              <path d="M172 178 Q110 120 74 72" />
              <path d="M308 168 Q360 112 408 82" />
              <path d="M308 196 Q368 232 414 252" />
              <path d="M172 204 Q112 246 72 268" />
            </g>
            {/* Origin & destination nodes */}
            <circle cx="74" cy="72" r="5" fill="#E6CF95" />
            <circle cx="408" cy="82" r="4.5" fill="#22D3EE" />
            <circle cx="414" cy="252" r="4.5" fill="#22D3EE" />
            <circle cx="72" cy="268" r="4.5" fill="#E6CF95" />
          </svg>
        </div>
      );
  }
}
