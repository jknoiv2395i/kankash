import React, { useState, useMemo } from 'react';
import { ArrowUpRight, RotateCcw, Building2, Layers } from 'lucide-react';
import { propertyListings, availableCategoriesSummary } from '../data/propertiesData';

export default function PropertiesExplorerSection({ onOpenInquiry }) {
  const [activeDealTab, setActiveDealTab] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const dealTabs = [
    { id: 'All', label: 'All' },
    { id: 'Sale', label: 'Sale' },
    { id: 'Rent', label: 'Rent' },
    { id: 'Lease', label: 'Lease' }
  ];

  const filteredProperties = useMemo(() => {
    return propertyListings.filter((item) => {
      if (activeDealTab !== 'All' && !item.transactionTypes.includes(activeDealTab)) {
        return false;
      }
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      return true;
    });
  }, [activeDealTab, selectedCategory]);

  const clearFilters = () => {
    setActiveDealTab('All');
    setSelectedCategory('All');
  };

  return (
    <section id="properties" className="w-full py-14 sm:py-18 bg-[#f5f5f5] scroll-mt-16">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#111111] leading-[1.12]">
              Properties available
              <br />
              for Sale &amp; Rent
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-[13px] text-neutral-500 leading-relaxed max-w-xs lg:ml-auto">
              Open Land, Flats, and Warehouses across sale, purchase, lease, and rent.
            </p>
          </div>
        </div>

        {/* Minimal Attached Folder-Tab Filter Bar */}
        <div className="mb-9">
          <div className="flex flex-wrap items-end gap-1">
            {dealTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDealTab(tab.id)}
                className={`px-5 py-2 text-xs font-medium transition-colors cursor-pointer rounded-t-[3px] ${
                  activeDealTab === tab.id
                    ? 'bg-white text-[#111111] border-t border-x border-neutral-200/80'
                    : 'bg-[#eaeaea] text-neutral-600 hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-white border border-neutral-200/80 rounded-b-[4px] rounded-tr-[4px] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-2 text-xs font-medium border rounded-[3px] transition-colors cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                }`}
              >
                All Categories
              </button>
              {availableCategoriesSummary.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(selectedCategory === cat.id ? 'All' : cat.id)}
                  className={`px-3.5 py-2 text-xs font-medium border rounded-[3px] transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {(activeDealTab !== 'All' || selectedCategory !== 'All') && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#111111] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  onOpenInquiry({
                    category: selectedCategory === 'All' ? 'Open Land' : selectedCategory,
                    transaction: activeDealTab === 'All' ? 'Sale' : activeDealTab
                  })
                }
                className="bg-[#111111] hover:bg-neutral-800 text-white text-xs font-medium px-4 py-2 rounded-[3px] transition-colors cursor-pointer whitespace-nowrap"
              >
                Show properties ({filteredProperties.length})
              </button>
            </div>
          </div>
        </div>

        {/* 3-Column Clean Cards (Zero Heavy Paragraphs — Matches Reference Design) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProperties.map((item) => (
            <article
              key={item.id}
              onClick={() =>
                onOpenInquiry({
                  title: item.name,
                  category: item.category,
                  transaction: item.transactionTypes[0] || 'Sale'
                })
              }
              className="bg-white border border-neutral-200/70 rounded-[3px] overflow-hidden hover:border-neutral-400 transition-colors flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-semibold text-[#111111] leading-snug">
                      {item.name}
                    </h3>
                    <span className="text-xs font-semibold text-[#111111] whitespace-nowrap shrink-0">
                      {item.dealLabel}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-3.5 pt-2.5 border-t border-neutral-100 flex items-center justify-between gap-3 text-[11px] text-neutral-500">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <Layers className="w-3 h-3 text-neutral-400" />
                    <span>{item.category}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <Building2 className="w-3 h-3 text-neutral-400" />
                    <span>{item.dealLabel}</span>
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-medium text-[#111111] whitespace-nowrap shrink-0">
                  <span>Enquire</span>
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
