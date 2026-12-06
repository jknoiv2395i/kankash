import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { aboutContent, corporateBrand, whyChooseUsPoints } from '../data/propertiesData';

export default function AboutWhySection() {
  return (
    <>
      {/* ABOUT KANAKSH GROUP — Concise Vision, Mission & Approach */}
      <section id="about" className="w-full py-12 sm:py-16 bg-[#f5f5f5] scroll-mt-16">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-9">
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#111111] leading-[1.12]">
                {aboutContent.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-[13px] text-neutral-500 leading-relaxed max-w-sm lg:ml-auto">
                {aboutContent.summary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {aboutContent.cards.map((card) => (
              <div
                key={card.number}
                className="bg-white border border-neutral-200/70 rounded-[3px] p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono font-semibold text-neutral-400 block mb-2">
                    {card.number}
                  </span>
                  <h3 className="text-base font-semibold text-[#111111] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    {card.text}
                  </p>
                </div>

                <a
                  href={card.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] hover:underline w-fit"
                >
                  <span>{card.cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE KANAKSH GROUP? — 5 Crisp Value Pillars */}
      <section id="why-choose-us" className="w-full py-12 sm:py-16 bg-[#f5f5f5] border-t border-neutral-200/60 scroll-mt-16">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-9">
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#111111] leading-[1.12]">
                Why choose
                <br />
                Kanaksh Group
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-[13px] text-neutral-500 leading-relaxed max-w-xs lg:ml-auto">
                {corporateBrand.secondaryTagline}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {whyChooseUsPoints.map((point) => (
              <div
                key={point.number}
                className="bg-white border border-neutral-200/70 rounded-[3px] p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono font-semibold text-neutral-400 block mb-2.5">
                    {point.number}
                  </span>
                  <h3 className="text-sm font-semibold text-[#111111] leading-snug mb-1.5">
                    {point.title}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    {point.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
