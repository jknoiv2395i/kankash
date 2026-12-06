import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { scopeOfWorkPillars } from '../data/propertiesData';

export default function ServicesSection({ onOpenInquiry }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = scopeOfWorkPillars[activeIndex];

  return (
    <section id="services" className="w-full py-14 sm:py-18 bg-[#f5f5f5] scroll-mt-16">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-9">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#111111] leading-[1.12]">
              See what we offer
              <br />
              and how we work
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-[13px] text-neutral-500 leading-relaxed max-w-xs lg:ml-auto">
              Targeted real estate consultancy across industrial, commercial, and infrastructure requirements.
            </p>
          </div>
        </div>

        {/* Interactive Split Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-neutral-200/80 rounded-[4px] overflow-hidden">
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-neutral-100">
            <div>
              <h3 className="text-2xl font-medium tracking-tight text-[#111111] leading-snug">
                {activeService.title}
              </h3>
              <p className="mt-2.5 text-xs text-neutral-600 leading-relaxed">
                {activeService.description}
              </p>

              <button
                type="button"
                onClick={() =>
                  onOpenInquiry({
                    title: activeService.title,
                    category: activeService.title,
                    transaction: 'Lease'
                  })
                }
                className="mt-5 inline-flex items-center gap-2 border border-neutral-200 hover:border-[#111111] text-[#111111] text-xs font-medium px-4 py-2 rounded-[3px] transition-colors cursor-pointer"
              >
                <span>Make a request</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Clean 6-Pillar Switcher */}
            <div className="mt-8 pt-4 border-t border-neutral-100 flex flex-col gap-1">
              {scopeOfWorkPillars.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left py-1.5 px-2 rounded-[2px] text-xs transition-colors cursor-pointer flex items-center justify-between ${
                      isActive
                        ? 'text-[#111111] font-semibold bg-neutral-100'
                        : 'text-neutral-400 hover:text-neutral-700'
                    }`}
                  >
                    <span>{pillar.shortTitle}</span>
                    {isActive && <ArrowUpRight className="w-3.5 h-3.5 text-[#111111]" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[400px] bg-neutral-100 overflow-hidden">
            <img
              src={activeService.img}
              alt={activeService.title}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute bottom-4 right-4 bg-white border border-neutral-200 rounded-[3px] px-3.5 py-2.5 shadow-sm">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 block">
                {activeService.badge}
              </span>
              <span className="text-xs font-medium text-[#111111]">
                {activeService.highlight}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
