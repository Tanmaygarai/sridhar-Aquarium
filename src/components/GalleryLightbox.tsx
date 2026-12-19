import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { GalleryItem } from '../data/storeData';
import { getGeneralWhatsAppUrl } from '../lib/whatsapp';
import { CategoryArtwork } from './CategoryArtwork';
import { WhatsAppIcon } from './WhatsAppIcon';

interface GalleryLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export function GalleryLightbox({ item, onClose }: GalleryLightboxProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04182A]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#06243D] rounded-2xl overflow-hidden shadow-2xl border border-white/12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-[#04182A]/80 text-white hover:bg-[#04182A] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CF95]"
          aria-label="Close gallery preview"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/10] w-full bg-[#04182A] overflow-hidden">
          {item.image && !imgFailed ? (
            <img
              src={item.image}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <CategoryArtwork variant={item.artwork ?? 'delivery'} />
          )}
        </div>

        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#E6CF95]">{item.categoryLabel}</p>
            <h3 id="gallery-lightbox-title" className="mt-1 text-lg font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-[#C8E2EE] leading-relaxed">{item.caption}</p>
          </div>
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#C8A24D] text-[#04182A] hover:bg-[#D9B86C] transition-colors whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>Ask About This Setup</span>
          </a>
        </div>
      </div>
    </div>
  );
}
