import { getGeneralWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <a
      href={getGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sridhar Aquarium on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center justify-center gap-2.5 h-12 w-12 sm:h-13 sm:w-auto sm:px-5 rounded-full bg-[#06243D] text-white border border-[#E6CF95]/45 shadow-[0_12px_28px_-8px_rgba(4,24,42,0.55)] hover:bg-[#0891B2] hover:border-white/40 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A24D] focus-visible:ring-offset-2"
    >
      <WhatsAppIcon className="w-5 h-5 text-[#E6CF95] group-hover:text-white shrink-0 transition-colors" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
