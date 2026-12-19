import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';
import { CategoryItem, CategorySlug, INITIAL_STORE_INFO } from '../data/storeData';
import {
  STORE_INSTAGRAM_HANDLE,
  STORE_INSTAGRAM_URL,
  STORE_MAPS_URL,
  STORE_TEL_URL,
  getGeneralWhatsAppUrl,
} from '../lib/whatsapp';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  categories: CategoryItem[];
  onExploreCategory: (categoryId: CategorySlug) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Products', href: '#products' },
  { label: 'Aquarium Gallery', href: '#gallery' },
  { label: 'Custom Aquarium', href: '#custom-aquarium' },
  { label: 'Shipping & Delivery', href: '#delivery' },
  { label: 'Contact Us', href: '#contact' },
];

export function Footer({ categories, onExploreCategory }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#04182A] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Sridhar Aquarium Home">
              <BrandLogo tone="light" />
            </a>
            <p className="mt-4 text-sm text-[#B7D6E4] leading-relaxed max-w-sm">
              Your destination in Davangere for vibrant aquarium fish, crystal-clear glass tanks,
              live plants, custom setups, birds, pets, and aquarium delivery across India.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#C8A24D] text-[#04182A] hover:bg-[#D9B86C] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={STORE_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>{STORE_INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#E6CF95] mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#C3DFEC] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#E6CF95] mb-4">Product Categories</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {categories.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onExploreCategory(category.id)}
                    className="text-sm text-[#C3DFEC] hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {category.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#E6CF95] mb-4">Store Details</h3>
            <ul className="space-y-3.5 text-sm text-[#C3DFEC]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#22D3EE] mt-0.5 shrink-0" />
                <span>{INITIAL_STORE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#22D3EE] shrink-0" />
                <a
                  href={STORE_TEL_URL}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  +91 {INITIAL_STORE_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={STORE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#E6CF95] hover:text-white transition-colors font-medium"
                >
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8EB7CA]">
          <p>© {currentYear} Sridhar Aquarium. All rights reserved.</p>
          <p>MCC A Block, Church Road, Davangere, Karnataka – 577004</p>
        </div>
      </div>
    </footer>
  );
}
