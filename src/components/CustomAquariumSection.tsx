import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CUSTOM_AQUARIUM_SERVICES, CustomSetupService } from '../data/storeData';
import { getCustomSetupWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function CustomAquariumSection() {
  const [activeId, setActiveId] = useState<string>(CUSTOM_AQUARIUM_SERVICES[1].id);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const activeService: CustomSetupService =
    CUSTOM_AQUARIUM_SERVICES.find((s) => s.id === activeId) ?? CUSTOM_AQUARIUM_SERVICES[0];

  return (
    <section
      id="custom-aquarium"
      className="relative bg-[#06243D] text-white py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle underwater ambient glow */}
      <div
        className="absolute top-0 right-0 w-[45vw] h-[45vw] max-w-[640px] max-h-[640px] rounded-full bg-radial from-[#0891B2]/20 via-[#0284C7]/5 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-sm font-semibold text-[#E6CF95] mb-2.5">Custom Aquarium Setup</p>
          <h2
            className="font-display font-semibold text-white tracking-tight leading-[1.15] text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3.3vw, 2.85rem)' }}
          >
            Bespoke Aquariums Designed for Your Space
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#C8E2EE] leading-relaxed">
            From calm home aquascapes to architectural office lounge installations, we plan tank
            dimensions, filtration, lighting, and species stocking around your interior.
          </p>
        </div>

        {/* Interactive Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Service List Selector */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-white/12 border-y border-white/12">
            {CUSTOM_AQUARIUM_SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={`py-5 px-4 text-left transition-colors duration-200 flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E6CF95] ${
                    isSelected ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  <div>
                    <span
                      className={`text-xs font-medium tracking-wide tabular-nums ${
                        isSelected ? 'text-[#E6CF95]' : 'text-[#8EC4DA]'
                      }`}
                    >
                      {service.index}. {service.title}
                    </span>
                    <p className="mt-1.5 text-sm text-[#D6EBF4]">{service.subtitle}</p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 mt-1 shrink-0 transition-transform duration-200 ${
                      isSelected ? 'text-[#E6CF95] translate-x-0.5' : 'text-white/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Service Spotlight */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl overflow-hidden bg-[#04182A] border border-white/12">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B3556]">
              {!imgFailed[activeService.id] && (
                <img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() =>
                    setImgFailed((prev) => ({ ...prev, [activeService.id]: true }))
                  }
                  className="w-full h-full object-cover transition-transform duration-700"
                />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#04182A] via-[#04182A]/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-6 right-6">
                <p className="text-xs font-medium text-[#E6CF95]">
                  Service {activeService.index}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white">
                  {activeService.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col flex-1">
              <p className="text-sm sm:text-[15px] text-[#CCE4EE] leading-relaxed">
                {activeService.description}
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {activeService.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#E4F3F8]">
                    <Check className="w-4 h-4 text-[#E6CF95] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#9CC5D8]">
                  Share your wall or room size on WhatsApp for a tailored setup consultation.
                </p>
                <a
                  href={getCustomSetupWhatsAppUrl(activeService.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-[#C8A24D] text-[#04182A] hover:bg-[#D9B86C] transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
