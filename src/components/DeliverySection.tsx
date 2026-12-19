import { Box, MapPin, ShieldCheck } from 'lucide-react';
import { getDeliveryWhatsAppUrl } from '../lib/whatsapp';
import { CategoryArtwork } from './CategoryArtwork';
import { WhatsAppIcon } from './WhatsAppIcon';

export function DeliverySection() {
  return (
    <section id="delivery" className="bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Content side */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#0891B2] mb-2.5">Shipping & Delivery</p>
            <h2
              className="font-display font-semibold text-[#06243D] tracking-tight leading-[1.15] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              We Deliver Happiness Across India!
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-[#445E73] leading-relaxed">
              Aquarium delivery is available from Davangere to locations across India. Every order
              is packed carefully to protect delicate glass tanks, equipment, plants, and live
              fish during transportation.
            </p>
            <p className="mt-3 text-sm text-[#5A7588] leading-relaxed">
              Because transit routes and weather conditions vary by city, delivery availability
              and dispatch timelines are always confirmed personally on WhatsApp before your
              order is scheduled.
            </p>

            <div className="mt-8 space-y-5 pt-6 border-t border-[#E6EFF3]">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#F0F9FC] text-[#0891B2] flex items-center justify-center shrink-0">
                  <Box className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#06243D]">
                    Safe Insulated Packaging
                  </h3>
                  <p className="mt-1 text-sm text-[#4A6578] leading-relaxed">
                    Cushioned multi-layer boxing for tanks and accessories, and oxygen-sealed
                    packing for live aquatic specimens.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#F0F9FC] text-[#0891B2] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#06243D]">
                    Secure Transportation Handling
                  </h3>
                  <p className="mt-1 text-sm text-[#4A6578] leading-relaxed">
                    Dispatch routes are chosen carefully based on item type and destination to
                    support safer arrival.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#F0F9FC] text-[#0891B2] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#06243D]">
                    Location Confirmation First
                  </h3>
                  <p className="mt-1 text-sm text-[#4A6578] leading-relaxed">
                    Message us your city and pin code to confirm delivery options and packaging
                    charges before ordering.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9">
              <a
                href={getDeliveryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-lg bg-[#06243D] text-white hover:bg-[#0B3556] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Check Delivery to Your City</span>
              </a>
            </div>
          </div>

          {/* Visual Illustration side */}
          <div className="lg:col-span-6 relative">
            <div className="h-full min-h-[340px] rounded-2xl overflow-hidden shadow-[0_20px_48px_-24px_rgba(6,36,61,0.35)] relative">
              <CategoryArtwork variant="delivery" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
                <div>
                  <p className="text-xs font-medium text-[#E6CF95]">Dispatch Hub</p>
                  <p className="text-base font-semibold">Davangere, Karnataka · Across India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
