import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { clientReviews } from '../data/propertiesData';

export default function TestimonialsSection() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-gray-950">
            What Our Clients Say About Us
          </h2>
          <div className="flex items-center gap-2.5 mt-2">
            <div className="flex -space-x-2">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                alt="Client 1"
                className="w-7 h-7 rounded-full border-2 border-white object-cover shadow-2xs"
              />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                alt="Client 2"
                className="w-7 h-7 rounded-full border-2 border-white object-cover shadow-2xs"
              />
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
                alt="Client 3"
                className="w-7 h-7 rounded-full border-2 border-white object-cover shadow-2xs"
              />
            </div>
            <p className="text-xs text-gray-500 font-medium">
              Thousands of stories of happy homeowners and sellers to buy
            </p>
          </div>
        </div>

        <div>
          <button className="bg-black hover:bg-gray-800 text-white text-xs font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 transition-all cursor-pointer shadow-xs">
            <span>Show More</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Middle Row: Stats Box (94%) + Featured Customer Story */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-10">
        
        {/* Left Stat Box */}
        <div className="lg:col-span-4 bg-white border border-gray-200/80 rounded-[2rem] p-7 sm:p-9 flex flex-col justify-between shadow-2xs min-h-[380px] sm:min-h-[440px]">
          <div>
            <span className="text-xs font-medium text-gray-500 tracking-normal">
              Facts & Numbers
            </span>
          </div>

          <div className="my-auto pt-6">
            <h3 className="text-[4.5rem] sm:text-[5.5rem] font-normal tracking-tight text-gray-950 leading-none">
              94%
            </h3>
            <p className="mt-4 text-[13px] sm:text-sm text-gray-800 font-normal leading-snug max-w-[210px]">
              of clients would recommend Hearthaven to their friends and family.
            </p>
          </div>

          {/* Empty spacer for balanced vertical alignment */}
          <div className="h-2" />
        </div>

        {/* Right Featured Customer Story Card */}
        <div className="lg:col-span-8 relative rounded-[2rem] overflow-hidden min-h-[380px] sm:min-h-[440px] shadow-sm flex flex-col justify-between p-7 sm:p-10 group">
          {/* High-res modern villa backdrop */}
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85"
            alt="Customer Story Villa"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
          />
          {/* Subtle gradient behind bottom text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

          {/* Top Left Label: Plain white text */}
          <div className="relative z-10">
            <span className="text-xs sm:text-sm font-medium text-white/90 drop-shadow-xs tracking-tight">
              Customer Story
            </span>
          </div>

          {/* Bottom Left Quote */}
          <div className="relative z-10 max-w-xl text-white">
            <p className="text-2xl sm:text-3xl font-medium tracking-tight text-white leading-snug drop-shadow-sm">
              “Hearthaven made my first home purchase smooth and stress-free.”
            </p>
            <span className="block mt-2 text-xs sm:text-sm font-normal text-white/85 drop-shadow-xs">
              - Amanda Rizky, Jakarta
            </span>
          </div>
        </div>

      </div>

      {/* Subheading: Hear What Our Members Says */}
      <div className="mb-4">
        <h4 className="text-xs font-semibold text-gray-400">
          Hear What Our Members Says
        </h4>
      </div>

      {/* Bottom 3 Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {clientReviews.map((rev) => (
          <div
            key={rev.id}
            className={`rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 ${
              rev.dark
                ? 'bg-[#0f172a] text-white shadow-lg'
                : 'bg-white border border-gray-200/90 text-gray-900 shadow-xs'
            }`}
          >
            <div>
              <p className={`text-xs leading-relaxed ${rev.dark ? 'text-gray-300' : 'text-gray-600'}`}>
                {rev.quote}
              </p>
            </div>

            <div className={`mt-6 pt-4 border-t flex items-center gap-3 ${rev.dark ? 'border-gray-800' : 'border-gray-100'}`}>
              <img
                src={rev.avatar}
                alt={rev.author}
                className="w-9 h-9 rounded-full object-cover border border-gray-300/40"
              />
              <div>
                <h5 className={`text-xs font-bold ${rev.dark ? 'text-white' : 'text-gray-950'}`}>
                  {rev.author}
                </h5>
                <p className={`text-[11px] ${rev.dark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {rev.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
