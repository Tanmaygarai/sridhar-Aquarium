import { useMemo, useState } from 'react';
import { ArrowUpRight, Instagram, Play } from 'lucide-react';
import { GalleryCategory, GalleryItem } from '../data/storeData';
import { STORE_INSTAGRAM_HANDLE, STORE_INSTAGRAM_URL } from '../lib/whatsapp';
import { CategoryArtwork } from './CategoryArtwork';
import { GalleryLightbox } from './GalleryLightbox';

const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'projects', label: 'Aquarium Projects' },
  { id: 'fish-collection', label: 'Fish Collection' },
  { id: 'deliveries', label: 'Deliveries' },
  { id: 'behind-the-scenes', label: 'Behind the Scenes' },
];

interface GallerySectionProps {
  items: GalleryItem[];
}

function GalleryCardMedia({ item }: { item: GalleryItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.image && !imgFailed) {
    return (
      <img
        src={item.image}
        alt={item.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    );
  }

  return (
    <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
      <CategoryArtwork variant={item.artwork ?? 'delivery'} />
    </div>
  );
}

export function GallerySection({ items }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'all') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  return (
    <section id="gallery" className="bg-[#F3FAFC] py-20 sm:py-28 border-b border-[#E2EEF3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0891B2] mb-2.5">Our Work Gallery</p>
            <h2
              className="font-display font-semibold text-[#06243D] tracking-tight leading-[1.15] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Aquarium Gallery & Highlights
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#4A6578] leading-relaxed">
              Explore aquarium project concepts, vibrant fish collections, safe delivery
              preparations, and glimpses from our Church Road showroom.
            </p>
          </div>

          <a
            href={STORE_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-white text-[#06243D] border border-[#D4E6EE] hover:border-[#0891B2] hover:text-[#0891B2] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow {STORE_INSTAGRAM_HANDLE}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Filter Bar */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-[#DFECF1]"
          role="tablist"
          aria-label="Filter gallery"
        >
          {GALLERY_FILTERS.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(filter.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
                  isActive
                    ? 'bg-[#06243D] text-white'
                    : 'bg-transparent text-[#445E73] hover:bg-white hover:text-[#06243D]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Instagram-style Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className={`group relative rounded-2xl overflow-hidden bg-[#06243D] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
                activeCategory === 'all' && idx === 0
                  ? 'sm:col-span-2 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[280px]'
                  : 'aspect-[4/3]'
              }`}
              aria-label={`View ${item.title}`}
            >
              <GalleryCardMedia item={item} />

              {/* Subtle play indicator for video highlight items */}
              {item.isVideoHighlight && (
                <span
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#04182A]/75 text-white border border-white/25 flex items-center justify-center backdrop-blur-sm"
                  aria-label="Setup highlight"
                >
                  <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                </span>
              )}

              {/* Hover Scrim & Caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#04182A]/90 via-[#04182A]/30 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <p className="text-xs font-medium text-[#E6CF95]">{item.categoryLabel}</p>
                <h3 className="mt-1 text-base font-semibold text-white leading-snug">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      <GalleryLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  );
}
