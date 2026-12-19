import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CategoryItem, CategorySlug } from '../data/storeData';
import { CategoryArtwork } from './CategoryArtwork';

interface CategoriesSectionProps {
  categories: CategoryItem[];
  onExploreCategory: (categoryId: CategorySlug) => void;
}

function CategoryMedia({ category }: { category: CategoryItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (category.image && !imgFailed) {
    return (
      <img
        src={category.image}
        alt={category.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
    );
  }

  return (
    <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
      <CategoryArtwork variant={category.artwork ?? 'accessories'} />
    </div>
  );
}

export function CategoriesSection({ categories, onExploreCategory }: CategoriesSectionProps) {
  return (
    <section id="categories" className="bg-[#F3FAFC] py-20 sm:py-28 border-y border-[#E2EEF3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0891B2] mb-2.5">Our Collections</p>
            <h2
              className="font-display font-semibold text-[#06243D] tracking-tight leading-[1.15] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Our Product Categories
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#4A6578] max-w-md leading-relaxed">
            Explore every corner of Sridhar Aquarium — from vibrant fish and live plants to
            custom glass installations, birds, and essential pet supplies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <article
              key={category.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(6,36,61,0.04)] hover:shadow-[0_16px_34px_-16px_rgba(6,36,61,0.18)] transition-all duration-300 flex flex-col border border-[#E3EFF4]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#06243D] relative">
                <CategoryMedia category={category} />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-[#06243D] leading-snug">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-[#4A6578] leading-relaxed flex-1">
                  {category.description}
                </p>

                <button
                  type="button"
                  onClick={() => onExploreCategory(category.id)}
                  className="mt-5 inline-flex items-center justify-between w-full pt-3.5 border-t border-[#EDF4F7] text-sm font-semibold text-[#06243D] hover:text-[#0891B2] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
