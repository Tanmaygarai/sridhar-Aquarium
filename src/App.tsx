/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CategoriesSection } from './components/CategoriesSection';
import { ContactSection } from './components/ContactSection';
import { CustomAquariumSection } from './components/CustomAquariumSection';
import { DeliverySection } from './components/DeliverySection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductFilter, ProductsSection } from './components/ProductsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import {
  CategorySlug,
  INITIAL_CATEGORIES,
  INITIAL_GALLERY_ITEMS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
} from './data/storeData';

export default function App() {
  const [productFilter, setProductFilter] = useState<ProductFilter>('all');

  const handleExploreCategory = (categoryId: CategorySlug) => {
    if (categoryId === 'custom-setup') {
      document.getElementById('custom-aquarium')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setProductFilter(categoryId);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#0B2235] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <CategoriesSection
          categories={INITIAL_CATEGORIES}
          onExploreCategory={handleExploreCategory}
        />
        <ProductsSection
          products={INITIAL_PRODUCTS}
          activeFilter={productFilter}
          onFilterChange={setProductFilter}
        />
        <CustomAquariumSection />
        <GallerySection items={INITIAL_GALLERY_ITEMS} />
        <DeliverySection />
        <WhyChooseUsSection />
        <ReviewsSection reviews={INITIAL_REVIEWS} />
        <ContactSection />
      </main>

      <Footer
        categories={INITIAL_CATEGORIES}
        onExploreCategory={handleExploreCategory}
      />
      <FloatingWhatsApp />
    </div>
  );
}
