import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  MessageSquare, 
  ChevronRight,
  ChevronLeft,
  Star
} from 'lucide-react';
import { heroGallery } from '../data/propertiesData';

export default function HeroSection() {
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0); // Default to 0 (Office Spaces)
  const currentHeroImg = heroGallery[activeGalleryIndex]?.img || heroGallery[0]?.img;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">
      {/* Top Hero Grid: Left Content + Right Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Heading, Subtitle & Contact Card */}
        <div className="lg:col-span-5 flex flex-col justify-between pt-2">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-gray-200 text-gray-800 text-xs font-semibold uppercase tracking-wider mb-4 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-900" />
              <span>Ready Spaces • Reliable Support</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-medium tracking-tight text-gray-950 leading-[1.14]">
              Providing Workspaces, Guest Houses & Project Support Solutions
            </h1>

            <p className="mt-4 text-xs sm:text-sm text-gray-600 max-w-lg leading-relaxed font-normal">
              Supporting organizations with the spaces, accommodation, and essential facilities required to establish and operate projects efficiently across India.
            </p>
          </div>

          {/* Corporate Support Desk Card */}
          <div className="mt-8 sm:mt-10 bg-white rounded-3xl p-4 border border-gray-200/90 shadow-2xs flex flex-col sm:flex-row gap-4 items-center">
            {/* Property preview thumbnail */}
            <div className="relative w-full sm:w-28 h-28 rounded-2xl overflow-hidden shrink-0 group bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=300&q=80"
                alt="Kanaksh Managed Workspace"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/10"></div>
            </div>

            {/* Info and button */}
            <div className="flex-1 w-full flex flex-col justify-between h-full py-0.5">
              <div className="flex items-center justify-between gap-2">
                <a
                  href="#contact-cta"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-900 border border-gray-300 rounded-full px-3 py-1 hover:bg-gray-50 transition-colors"
                >
                  <span>Contact With Us</span>
                  <ArrowUpRight className="w-3 h-3 text-gray-500" />
                </a>
                <span className="text-[10px] text-gray-400 font-mono tracking-wider">DIRECT</span>
              </div>

              <div className="my-2">
                <a
                  href="mailto:contact@kanakshgroup.com"
                  className="text-xs text-gray-600 hover:text-gray-950 transition-colors block font-mono"
                >
                  contact@kanakshgroup.com
                </a>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-gray-100">
                <div>
                  <h4 className="text-sm font-bold text-gray-900 leading-tight">Enterprise Client Desk</h4>
                  <p className="text-[11px] text-gray-500">Kanaksh Group Operations</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-700">
                  <MessageSquare className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Image Showcase & Thumbnail Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Main Hero Photo Container */}
          <div className="relative w-full h-[320px] sm:h-[420px] rounded-3xl overflow-hidden shadow-xs border border-gray-200/80 group bg-gray-100">
            <img
              src={currentHeroImg}
              alt={heroGallery[activeGalleryIndex]?.title || "Kanaksh Group Space"}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-102"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />

            {/* Floating Review Badge */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md rounded-full px-3.5 py-1.5 shadow-md flex items-center gap-2 border border-white/40">
              <div className="flex -space-x-2">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt="Reviewer 1"
                  className="w-6 h-6 rounded-full border border-white object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                  alt="Reviewer 2"
                  className="w-6 h-6 rounded-full border border-white object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80"
                  alt="Reviewer 3"
                  className="w-6 h-6 rounded-full border border-white object-cover"
                />
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold text-gray-900">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>4.9</span>
                <span className="text-gray-500 font-normal">(1.5k Reviews)</span>
              </div>
            </div>
          </div>

          {/* Thumbnail preview carousel cards */}
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((offset) => {
              const previewIndex = (activeGalleryIndex + offset) % heroGallery.length;
              const item = heroGallery[previewIndex];
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveGalleryIndex(previewIndex)}
                  className="relative h-20 sm:h-24 rounded-2xl overflow-hidden border border-gray-200/80 shadow-xs text-left group cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-900"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                </button>
              );
            })}
          </div>

          {/* Numbered Pagination (1 - 8) */}
          <div className="flex items-center justify-center gap-1.5 py-1 text-xs text-gray-500 font-medium">
            <button
              onClick={() => setActiveGalleryIndex((prev) => (prev > 0 ? prev - 1 : heroGallery.length - 1))}
              className="p-1 hover:text-gray-900 cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {heroGallery.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveGalleryIndex(idx)}
                className={`w-6 h-6 rounded-full text-xs font-semibold transition-all flex items-center justify-center cursor-pointer ${
                  activeGalleryIndex === idx
                    ? 'bg-black text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {idx + 1}
              </button>
            ))}
            <button
              onClick={() => setActiveGalleryIndex((prev) => (prev + 1) % heroGallery.length)}
              className="p-1 hover:text-gray-900 cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
