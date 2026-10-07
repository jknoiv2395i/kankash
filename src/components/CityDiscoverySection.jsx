import React, { useState } from 'react';
import { 
  ChevronDown, 
  ArrowUpRight, 
  Bookmark, 
  Bed, 
  Bath, 
  Hexagon
} from 'lucide-react';

export default function CityDiscoverySection() {
  const [bookmarked, setBookmarked] = useState(false);

  const tags = [
    { label: 'Cleanliness' },
    { label: 'Honest' },
    { label: 'Trusted' },
    { label: 'Luxury' }
  ];

  const faqCards = [1, 2, 3];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Enclosed Light Grey Rounded Card */}
        <div className="lg:col-span-8 bg-[#f4f5f6] rounded-[2.5rem] p-6 sm:p-9 flex flex-col justify-between border border-gray-200/60">
          <div>
            {/* Header: Title on Left, 2x2 Tags on Right */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              
              {/* Title with Inline Badge */}
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-tight text-gray-950 leading-[1.2]">
                <span>Discover and book</span>
                <span className="flex items-center gap-2 mt-1">
                  <span>Beautiful</span>
                  <span className="inline-flex items-center align-middle px-1 py-0.5 rounded-full bg-white border border-gray-300 shadow-2xs overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=160&q=80" 
                      alt="Modern villa architecture" 
                      className="w-10 h-5 object-cover rounded-full"
                    />
                  </span>
                  <span>City's</span>
                </span>
              </h2>

              {/* 2x2 Tag Pills */}
              <div className="grid grid-cols-2 gap-2 shrink-0">
                {tags.map((tag) => (
                  <div
                    key={tag.label}
                    className="bg-white border border-gray-200/90 text-gray-800 text-[11px] font-medium px-3.5 py-1.5 rounded-full shadow-2xs flex items-center gap-1.5 select-none"
                  >
                    <span className="text-gray-900 text-sm leading-none">•</span>
                    <span>{tag.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Translation / Info Bar */}
            <div className="mt-8 bg-white rounded-full p-2 pl-3 pr-2 border border-gray-200/70 shadow-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 shrink-0">
                  <ChevronDown className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs text-gray-700 font-medium tracking-tight">
                  Some Info Has Been Automatically Translated
                </span>
              </div>

              {/* Show More Pill */}
              <button className="bg-[#f2f3f5] hover:bg-gray-200 text-gray-900 text-xs font-semibold pl-4 pr-1.5 py-1 rounded-full flex items-center gap-2 transition-colors cursor-pointer shrink-0">
                <span>Show More</span>
                <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center shadow-xs">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </button>
            </div>
          </div>

          {/* 3 FAQ Question Cards */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {faqCards.map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-6 border border-gray-200/70 shadow-2xs flex flex-col justify-between hover:shadow-xs transition-shadow min-h-[170px]"
              >
                <div>
                  <div className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 text-xs font-semibold mb-5">
                    ?
                  </div>
                  <h4 className="text-[15px] font-semibold text-gray-950 leading-snug">
                    Can I sell my<br />home?
                  </h4>
                </div>
                <p className="text-[11px] text-gray-400 mt-4 leading-relaxed font-normal">
                  Absolutely. We offer listing<br />support, home valuation.
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* Right Side: Featured Sunny Meadows Estate Card */}
        <div className="lg:col-span-4">
          <div className="relative h-full min-h-[460px] rounded-[2.5rem] overflow-hidden shadow-sm group">
            {/* Background Villa Image */}
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85"
              alt="Sunny Meadows Estate"
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

            {/* Inner Content Card (floating at bottom) */}
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-3xl p-5 shadow-xl border border-white/80">
              {/* Header with Title and Bookmark */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-gray-950 leading-tight">
                    Sunny Meadows<br />Estate
                  </h3>
                </div>
                <button
                  onClick={() => setBookmarked(!bookmarked)}
                  className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                    bookmarked
                      ? 'bg-red-50 border-red-200 text-red-500'
                      : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                  aria-label="Bookmark property"
                >
                  <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-red-500' : ''}`} />
                </button>
              </div>

              {/* Specs: 4 Beds, 2 Bathrooms, 250 m² */}
              <div className="flex items-center gap-3 mt-3 text-[11px] text-gray-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <Bed className="w-3.5 h-3.5 text-gray-400" />
                  <span>4 Beds</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Bath className="w-3.5 h-3.5 text-gray-400" />
                  <span>2 Bathrooms</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Hexagon className="w-3.5 h-3.5 text-gray-400" />
                  <span>250 m²</span>
                </span>
              </div>

              {/* Price & Action Button */}
              <div className="flex items-center justify-between mt-4 pt-1">
                <div>
                  <span className="text-xl font-bold tracking-tight text-gray-950">$10.000</span>
                </div>
                <button className="bg-black hover:bg-gray-800 text-white text-xs font-semibold pl-4 pr-1.5 py-1.5 rounded-full flex items-center gap-2.5 transition-all cursor-pointer shadow-xs">
                  <span>Show more</span>
                  <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center shadow-xs">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
