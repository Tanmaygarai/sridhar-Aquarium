import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { getGeneralWhatsAppUrl } from '../lib/whatsapp';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Products', href: '#products' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Custom Aquarium', href: '#custom-aquarium' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-[#DDEAF0] shadow-[0_6px_28px_-14px_rgba(6,36,61,0.18)]'
          : 'bg-[#04182A]/55 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded-md"
          aria-label="Sridhar Aquarium Home"
        >
          <BrandLogo tone={scrolled || mobileOpen ? 'dark' : 'light'} />
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 relative py-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded ${
                scrolled
                  ? 'text-[#2B465C] hover:text-[#06243D]'
                  : 'text-white/90 hover:text-white'
              } after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#C8A24D] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary WhatsApp action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
              scrolled || mobileOpen
                ? 'bg-[#06243D] text-white hover:bg-[#0B3556]'
                : 'bg-[#C8A24D] text-[#04182A] hover:bg-[#D9B86C]'
            }`}
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp Enquiry</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
              scrolled || mobileOpen
                ? 'text-[#06243D] hover:bg-[#F3FAFC]'
                : 'text-white hover:bg-white/10'
            }`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#DDEAF0] px-5 pt-4 pb-6 shadow-lg">
          <nav className="flex flex-col divide-y divide-[#EDF4F7]" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3.5 text-base font-medium text-[#0B2235] hover:text-[#0891B2] transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
          <div className="mt-5">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#06243D] text-white hover:bg-[#0B3556] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
