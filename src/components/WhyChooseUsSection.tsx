import { Fish, Headphones, Layers, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import { WHY_CHOOSE_ITEMS, WhyChooseItem } from '../data/storeData';

function renderIcon(iconName: WhyChooseItem['iconName']) {
  const cls = 'w-5 h-5';
  switch (iconName) {
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'fish':
      return <Fish className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'package':
      return <PackageCheck className={cls} />;
    case 'headphones':
      return <Headphones className={cls} />;
    case 'truck':
      return <Truck className={cls} />;
  }
}

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="bg-[#F3FAFC] py-20 sm:py-24 border-y border-[#E2EEF3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#0891B2] mb-2.5">Why Choose Us</p>
          <h2
            className="font-display font-semibold text-[#06243D] tracking-tight leading-[1.15] text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)' }}
          >
            Built Around Healthy Stock & Thoughtful Care
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col pt-6 border-t border-[#D3E5ED]"
            >
              <div className="w-11 h-11 rounded-xl bg-white text-[#06243D] border border-[#DCEBF1] flex items-center justify-center mb-4">
                {renderIcon(item.iconName)}
              </div>
              <h3 className="text-lg font-semibold text-[#06243D]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#4A6578] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
