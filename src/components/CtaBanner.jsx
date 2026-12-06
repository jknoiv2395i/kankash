import React from 'react';
import { corporateBrand } from '../data/propertiesData';

export default function CtaBanner({ onOpenInquiry }) {
  return (
    <section className="w-full py-10 sm:py-12 bg-[#f5f5f5]">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-neutral-200/80 rounded-[4px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.025em] text-[#111111] leading-[1.15]">
              {corporateBrand.tagline}
            </h2>
            <p className="mt-2.5 text-xs sm:text-[13px] text-neutral-500 leading-relaxed max-w-md">
              {corporateBrand.secondaryTagline} Open Land, Flats, and Warehouses across sale, purchase, lease, and rental.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#properties"
                className="bg-[#111111] hover:bg-neutral-800 text-white text-xs font-medium px-5 py-2.5 rounded-[3px] transition-colors"
              >
                Explore properties
              </a>
              <button
                type="button"
                onClick={() => onOpenInquiry({})}
                className="bg-white hover:bg-neutral-50 border border-neutral-200 text-[#111111] text-xs font-medium px-5 py-2.5 rounded-[3px] transition-colors cursor-pointer"
              >
                Book a call
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-52 sm:h-60 flex items-center justify-end">
            <div className="w-44 sm:w-52 h-44 sm:h-48 overflow-hidden rounded-[3px] border border-neutral-200 bg-neutral-100 -mr-10 relative z-0 opacity-95">
              <img
                src="/images/warehouse-facility.jpg"
                alt="Commercial warehouse facility"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-52 sm:w-60 h-52 sm:h-56 overflow-hidden rounded-[3px] border border-neutral-200 bg-neutral-100 shadow-lg relative z-10">
              <img
                src="/images/hero-complex.jpg"
                alt="Commercial and industrial property complex"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
