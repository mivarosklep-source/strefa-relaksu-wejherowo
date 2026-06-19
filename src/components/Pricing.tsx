import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import pricingData from '../../content/pricing.json';
import contactData from '../../content/contact.json';

type PriceItem = {
  name: string;
  price: string;
  duration?: string;
  note?: string;
};

type Category = {
  title: string;
  emoji: string;
  color: string;
  items: PriceItem[];
};

function CategoryCard({ category }: { category: Category }) {
  const [isOpen, setIsOpen] = useState(false);
  const displayItems = isOpen ? category.items : category.items.slice(0, 4);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className={`bg-gradient-to-r ${category.color} p-5 flex items-center gap-3`}>
        <span className="text-2xl">{category.emoji}</span>
        <h3 className="font-display text-xl font-bold text-white">{category.title}</h3>
      </div>

      <div className="p-4 sm:p-5">
        <div className="space-y-0">
          {displayItems.map((item, index) => (
            <div
              key={index}
              className={`flex items-start justify-between py-3 ${
                index < displayItems.length - 1 ? 'border-b border-gray-50' : ''
              }`}
            >
              <div className="flex-1 min-w-0 pr-3">
                <p className="text-sm font-medium text-gray-800">{item.name}</p>
                {item.duration && (
                  <p className="text-xs text-gray-400 mt-0.5">⏱ {item.duration}</p>
                )}
                {item.note && (
                  <p className="text-xs text-gray-400 mt-0.5">{item.note}</p>
                )}
              </div>
              <span className="text-sm font-bold text-primary-700 whitespace-nowrap">{item.price}</span>
            </div>
          ))}
        </div>

        {category.items.length > 4 && (
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="mt-3 w-full flex items-center justify-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 py-2 rounded-lg hover:bg-primary-50 transition-colors"
          >
            {isOpen ? (
              <>Zwiń <ChevronUp className="w-4 h-4" /></>
            ) : (
              <>Pokaż więcej ({category.items.length - 4}) <ChevronDown className="w-4 h-4" /></>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="cennik" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-6">
            💰 Cennik
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Przejrzysty <span className="text-gradient">cennik usług</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Poznaj nasze ceny. Rezerwuj wizytę online przez Booksy lub zadzwoń do nas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pricingData.categories.map((category, index) => (
            <CategoryCard key={index} category={category} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={contactData.booksy_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-bold rounded-full hover:from-primary-700 hover:to-primary-600 transition-all duration-300 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40"
          >
            Zarezerwuj wizytę na Booksy
            <ExternalLink className="w-4 h-4" />
          </a>
          <p className="mt-3 text-sm text-gray-400">
            Pełny cennik i aktualne promocje dostępne na Booksy
          </p>
        </div>
      </div>
    </section>
  );
}
