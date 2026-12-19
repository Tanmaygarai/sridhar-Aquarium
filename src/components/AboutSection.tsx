import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { ASSETS, INITIAL_STORE_INFO } from '../data/storeData';
import { STORE_MAPS_URL } from '../lib/whatsapp';

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Image Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#06243D] to-[#0B3556]">
              {!imgFailed && (
                <img
                  src={ASSETS.storeShowroom}
                  alt="Inside Sridhar Aquarium showroom with illuminated crystal-clear aquariums"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#04182A]/60 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 text-white">
                <p className="text-sm font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E6CF95] shrink-0" />
                  <span>Church Road, Davangere</span>
                </p>
              </div>
            </div>
          </div>

          {/* Text Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#0891B2] mb-3">About Us</p>
            <h2
              className="font-display font-semibold text-[#06243D] tracking-tight leading-[1.15] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Welcome to Sridhar Aquarium
            </h2>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base text-[#445E73] leading-relaxed">
              <p>
                Located in MCC A Block on Church Road, Davangere, Sridhar Aquarium brings together
                vibrant aquarium fish, crystal-clear glass tanks, live aquatic plants, dependable
                filtration gear, companion birds, and thoughtfully chosen pet essentials under one roof.
              </p>
              <p>
                Whether you are setting up your first peaceful desktop tank or planning a custom
                centrepiece aquarium for a living room, office lounge, or commercial interior, we
                focus on healthy stock, balanced hardware, and clear guidance at every step.
              </p>
              <p>
                Every enquiry is handled personally — helping you select compatible species, matched
                accessories, and safe packaging options whether you visit our store or order from
                another city in India.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2EEF3] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-[#06243D]">Complete Aquatic Store</h3>
                <p className="mt-1.5 text-sm text-[#546E82] leading-relaxed">
                  Tropical fish, rimless tanks, plants, filters, LED lighting, birds, and daily pet care.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#06243D]">Personal Guidance</h3>
                <p className="mt-1.5 text-sm text-[#546E82] leading-relaxed">
                  Direct WhatsApp and phone support for setup planning, stocking, and ongoing care.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#custom-aquarium"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-[#06243D] text-white hover:bg-[#0B3556] transition-colors whitespace-nowrap"
              >
                <span>Explore Custom Setups</span>
              </a>
              <a
                href={STORE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0891B2] hover:text-[#06243D] transition-colors whitespace-nowrap"
              >
                <span>Get Directions · {INITIAL_STORE_INFO.locationShort}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
