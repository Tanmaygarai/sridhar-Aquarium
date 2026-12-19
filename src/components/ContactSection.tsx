import { useMemo, useState } from 'react';
import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';
import { INITIAL_STORE_INFO } from '../data/storeData';
import {
  STORE_INSTAGRAM_HANDLE,
  STORE_INSTAGRAM_URL,
  STORE_MAPS_EMBED_URL,
  STORE_MAPS_URL,
  STORE_TEL_URL,
  createWhatsAppUrl,
  getGeneralWhatsAppUrl,
} from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactSection() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isReady = name.trim().length > 0 && message.trim().length > 0;

  const whatsappHref = useMemo(() => {
    const cityLine = city.trim() ? `\nCity: ${city.trim()}` : '';
    const fullText = `Hello Sridhar Aquarium!\nName: ${name.trim()}${cityLine}\nEnquiry: ${message.trim()}`;
    return createWhatsAppUrl(fullText);
  }, [name, city, message]);

  return (
    <section id="contact" className="bg-[#F3FAFC] py-20 sm:py-28 border-t border-[#E2EEF3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#0891B2] mb-2.5">Contact Us</p>
          <h2
            className="font-display font-semibold text-[#06243D] tracking-tight leading-[1.15] text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            Visit or Connect With Sridhar Aquarium
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#4A6578] leading-relaxed">
            Drop by our Davangere showroom or reach out directly by phone, WhatsApp, or Instagram
            for product availability, pricing, custom builds, and delivery enquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Contact Details + Quick WhatsApp Form */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-2xl border border-[#E2EEF3] p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#06243D]">
                {INITIAL_STORE_INFO.name}
              </h3>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#0891B2] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#5C7689]">Address</p>
                    <p className="mt-0.5 text-sm text-[#0B2235] leading-relaxed">
                      {INITIAL_STORE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#0891B2] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#5C7689]">Phone & WhatsApp</p>
                    <a
                      href={STORE_TEL_URL}
                      className="mt-0.5 text-sm font-semibold text-[#06243D] hover:text-[#0891B2] transition-colors inline-block tabular-nums"
                    >
                      +91 {INITIAL_STORE_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram className="w-5 h-5 text-[#0891B2] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#5C7689]">Instagram</p>
                    <a
                      href={STORE_INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 text-sm font-semibold text-[#06243D] hover:text-[#0891B2] transition-colors inline-flex items-center gap-1"
                    >
                      <span>{STORE_INSTAGRAM_HANDLE}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-[#EDF4F7] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={STORE_TEL_URL}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg border border-[#CFE2EB] text-[#06243D] hover:bg-[#F3FAFC] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg bg-[#06243D] text-white hover:bg-[#0B3556] transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quick Enquiry Form sending directly to WhatsApp */}
            <div className="bg-white rounded-2xl border border-[#E2EEF3] p-6 sm:p-8 flex flex-col gap-4">
              <div>
                <h3 className="text-base font-semibold text-[#06243D]">Send a Quick Enquiry</h3>
                <p className="mt-1 text-xs text-[#5C7689]">
                  Opens WhatsApp directly with your message pre-filled.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="enquiry-name" className="block text-xs font-medium text-[#2E4A60] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4E5ED] bg-[#F9FCFD] text-[#06243D] focus:outline-none focus:ring-2 focus:ring-[#0891B2] focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-city" className="block text-xs font-medium text-[#2E4A60] mb-1.5">
                    City (optional)
                  </label>
                  <input
                    id="enquiry-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Davangere"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4E5ED] bg-[#F9FCFD] text-[#06243D] focus:outline-none focus:ring-2 focus:ring-[#0891B2] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-message" className="block text-xs font-medium text-[#2E4A60] mb-1.5">
                  How can we help?
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Tell us about the fish, tank size, or custom aquarium setup you are looking for..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4E5ED] bg-[#F9FCFD] text-[#06243D] focus:outline-none focus:ring-2 focus:ring-[#0891B2] focus:bg-white resize-none"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-[#B42318]" role="alert">
                  {error}
                </p>
              )}

              {isReady ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#C8A24D] text-[#04182A] hover:bg-[#D9B86C] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setError('Please enter your name and enquiry message.')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#C8A24D]/75 text-[#04182A] hover:bg-[#C8A24D] transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive Google Map Embed */}
          <div className="lg:col-span-7 flex flex-col bg-white rounded-2xl border border-[#E2EEF3] overflow-hidden min-h-[420px]">
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#EDF4F7]">
              <div>
                <p className="text-sm font-semibold text-[#06243D]">Find Us in Davangere</p>
                <p className="text-xs text-[#5A7588]">MCC A Block, Church Road – 577004</p>
              </div>
              <a
                href={STORE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0891B2] hover:text-[#06243D] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open in Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="flex-1 relative bg-[#E7F2F7] min-h-[360px]">
              <iframe
                title="Sridhar Aquarium location map – MCC A Block, Church Road, Davangere"
                src={STORE_MAPS_EMBED_URL}
                className="w-full h-full border-0 min-h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
