import React from 'react';
import { corporateBrand } from '../data/propertiesData';

export default function HeroSection({ onOpenInquiry }) {
  return (
    <section className="w-full bg-white pt-8 sm:pt-12 pb-0 overflow-hidden">
      {/* Top Editorial Text Row */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-[-0.03em] text-[#111111] leading-[1.06]">
            {corporateBrand.headline}
          </h1>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onOpenInquiry({})}
              className="bg-[#111111] hover:bg-neutral-800 text-white text-[11px] font-medium px-5 py-2.5 rounded-[2px] transition-colors cursor-pointer"
            >
              Book a call
            </button>
          </div>
        </div>
      </div>

      {/* Seamless Full-Width White-Sky Architectural Showcase */}
      <div className="w-full max-w-[1440px] mx-auto -mt-6 sm:-mt-12 lg:-mt-16 pointer-events-none select-none">
        <img
          src="/images/hero-building.jpg"
          alt="Kanaksh Group modern architectural commercial and industrial property"
          className="w-full h-auto mix-blend-darken block"
        />
      </div>
    </section>
  );
}
