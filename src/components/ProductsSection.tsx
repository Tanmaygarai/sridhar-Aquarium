import { useMemo, useState } from 'react';
import { Eye, Search, X } from 'lucide-react';
import { CategorySlug, ProductItem } from '../data/storeData';
import { getProductWhatsAppUrl } from '../lib/whatsapp';
import { CategoryArtwork } from './CategoryArtwork';
import { ProductModal } from './ProductModal';
import { WhatsAppIcon } from './WhatsAppIcon';

export type ProductFilter = 'all' | Exclude<CategorySlug, 'custom-setup'>;

const FILTER_TABS: { id: ProductFilter; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'aquarium-fish', label: 'Aquarium Fish' },
  { id: 'aquarium-tanks', label: 'Tanks' },
  { id: 'aquarium-plants', label: 'Plants' },
  { id: 'filters-pumps', label: 'Filters & Pumps' },
  { id: 'aquarium-accessories', label: 'Accessories' },
  { id: 'birds', label: 'Birds' },
  { id: 'pets', label: 'Pets' },
];

interface ProductsSectionProps {
  products: ProductItem[];
  activeFilter: ProductFilter;
  onFilterChange: (filter: ProductFilter) => void;
}

function ProductCardMedia({ product }: { product: ProductItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.image && !imgFailed) {
    return (
      <img
        src={product.image}
        alt={product.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
          product.imagePosition ?? 'object-center'
        }`}
      />
    );
  }

  return (
    <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
      <CategoryArtwork variant={product.artwork ?? 'accessories'} />
    </div>
  );
}

export function ProductsSection({
  products,
  activeFilter,
  onFilterChange,
}: ProductsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = activeFilter === 'all' || product.categoryId === activeFilter;
      const matchesQuery =
        q.length === 0 ||
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [products, activeFilter, searchQuery]);

  return (
    <section id="products" className="bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0891B2] mb-2.5">Product Catalogue</p>
            <h2
              className="font-display font-semibold text-[#06243D] tracking-tight leading-[1.15] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Featured Products
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#4A6578] leading-relaxed">
              Browse our curated aquarium range. Current stock and pricing are confirmed directly
              on WhatsApp with every product enquiry pre-filled for you.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full sm:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#6B8599] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fish, tanks, filters..."
              aria-label="Search products"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#F5FAFC] border border-[#D7E6EE] rounded-lg text-[#06243D] placeholder:text-[#6D8699] focus:outline-none focus:ring-2 focus:ring-[#0891B2] focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5A7588] hover:text-[#06243D]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-10 border-b border-[#E6EFF3]"
          role="tablist"
          aria-label="Filter products by category"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
                  isActive
                    ? 'bg-[#06243D] text-white'
                    : 'bg-transparent text-[#445E73] hover:bg-[#F1F8FB] hover:text-[#06243D]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-[#E2EEF3] overflow-hidden flex flex-col hover:shadow-[0_18px_36px_-18px_rgba(6,36,61,0.18)] hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Product Image */}
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#06243D] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0891B2]"
                  aria-label={`View details for ${product.name}`}
                >
                  <ProductCardMedia product={product} />
                  <span className="absolute inset-0 bg-[#04182A]/0 group-hover:bg-[#04182A]/25 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/95 text-[#06243D] text-xs font-semibold shadow-sm">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </span>
                  </span>
                </button>

                {/* Product Body */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-medium text-[#5A768A] flex items-center gap-2">
                    <span className="text-[#0891B2] font-semibold">{product.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.availabilityNote}</span>
                  </p>

                  <h3 className="mt-2 text-lg font-semibold text-[#06243D] leading-snug">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="text-left hover:text-[#0891B2] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm text-[#4A6578] leading-relaxed flex-1">
                    {product.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#EDF4F7] flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[#06243D] tabular-nums whitespace-nowrap">
                      {product.price ?? 'Enquire for Price'}
                    </span>

                    <a
                      href={getProductWhatsAppUrl(product.name, product.categoryLabel)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#06243D] text-white hover:bg-[#0891B2] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center bg-[#F5FAFC] rounded-2xl border border-[#E2EEF3] px-6">
            <p className="text-base font-semibold text-[#06243D]">
              No matching products found
            </p>
            <p className="mt-2 text-sm text-[#4A6578]">
              Try a different keyword or reset the filter, or ask us directly on WhatsApp for special requests.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onFilterChange('all');
              }}
              className="mt-5 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#06243D] text-white hover:bg-[#0B3556] transition-colors cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        )}
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  );
}
