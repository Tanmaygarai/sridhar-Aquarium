import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { ProductItem } from '../data/storeData';
import { getProductWhatsAppUrl } from '../lib/whatsapp';
import { CategoryArtwork } from './CategoryArtwork';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04182A]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl overflow-hidden max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 shadow-2xl max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-white/95 text-[#06243D] hover:bg-[#F3FAFC] flex items-center justify-center shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
          aria-label="Close product details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Visual side */}
        <div className="bg-[#06243D] aspect-[4/3] md:aspect-auto md:min-h-[380px] relative overflow-hidden">
          {product.image && !imgFailed ? (
            <img
              src={product.image}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`w-full h-full object-cover ${product.imagePosition ?? 'object-center'}`}
            />
          ) : (
            <CategoryArtwork variant={product.artwork ?? 'accessories'} />
          )}
        </div>

        {/* Details side */}
        <div className="p-6 sm:p-8 flex flex-col overflow-y-auto">
          <p className="text-xs font-semibold text-[#0891B2]">
            {product.categoryLabel}
            <span className="mx-2 text-[#9EB5C4]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#5C7689] font-medium">{product.availabilityNote}</span>
          </p>

          <h3
            id="product-modal-title"
            className="mt-2 font-display text-2xl font-semibold text-[#06243D] leading-snug"
          >
            {product.name}
          </h3>

          <p className="mt-3 text-sm sm:text-[15px] text-[#445E73] leading-relaxed">
            {product.description}
          </p>

          <ul className="mt-5 space-y-2.5">
            {product.details.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#2E4A60]">
                <Check className="w-4 h-4 text-[#0891B2] mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6 border-t border-[#E6EFF3] flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-[#5C7689]">Pricing</span>
              <span className="text-base font-semibold text-[#06243D] tabular-nums">
                {product.price ?? 'Enquire for Price'}
              </span>
            </div>

            <a
              href={getProductWhatsAppUrl(product.name, product.categoryLabel)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#06243D] text-white hover:bg-[#0B3556] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
