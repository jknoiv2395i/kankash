import React, { useState } from 'react';
import { ArrowUpRight, MapPin, Compass } from 'lucide-react';

export default function MapSection() {
  const [activePin, setActivePin] = useState(1);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-1 sm:pt-2 pb-10 sm:pb-14">
      <div className="bg-[#f8fafc] border border-gray-200/90 rounded-3xl p-6 sm:p-10 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-8 overflow-hidden">
        
        {/* Left Side: Circular Radar Interactive Map Graphic */}
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <div className="relative w-full max-w-[420px] aspect-square rounded-3xl bg-white border border-gray-200 shadow-sm p-3 overflow-hidden flex items-center justify-center">
            
            {/* Map Canvas Background Pattern */}
            <div className="absolute inset-0 bg-[#f1f5f9] overflow-hidden opacity-90">
              {/* Stylized River Waterway */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" fill="none">
                <path
                  d="M-50,280 C60,260 120,340 220,310 C320,280 350,380 450,350 L450,420 L-50,420 Z"
                  fill="#93c5fd"
                  opacity="0.65"
                />
                <path
                  d="M-30,310 C80,290 140,360 240,330 C340,300 370,400 470,370"
                  stroke="#60a5fa"
                  strokeWidth="6"
                  opacity="0.4"
                />

                {/* Street Grid Lines */}
                <path d="M50,0 L50,400 M100,0 L100,400 M150,0 L150,400 M200,0 L200,400 M250,0 L250,400 M300,0 L300,400 M350,0 L350,400" stroke="#e2e8f0" strokeWidth="1.5" />
                <path d="M0,50 L400,50 M0,100 L400,100 M0,150 L400,150 M0,200 L400,200 M0,250 L400,250 M0,300 L400,300 M0,350 L400,350" stroke="#e2e8f0" strokeWidth="1.5" />
                
                {/* Diagonal Avenues */}
                <path d="M0,80 L350,380" stroke="#cbd5e1" strokeWidth="3" />
                <path d="M80,0 L400,320" stroke="#cbd5e1" strokeWidth="2.5" />
                <path d="M300,0 L0,300" stroke="#cbd5e1" strokeWidth="2.5" />

                {/* City Blocks Blocks */}
                <rect x="60" y="60" width="30" height="30" rx="4" fill="#e2e8f0" />
                <rect x="110" y="60" width="30" height="25" rx="4" fill="#cbd5e1" />
                <rect x="160" y="70" width="25" height="20" rx="4" fill="#e2e8f0" />
                <rect x="210" y="60" width="30" height="30" rx="4" fill="#cbd5e1" />
                <rect x="110" y="110" width="30" height="30" rx="4" fill="#e2e8f0" />
                <rect x="260" y="110" width="30" height="30" rx="4" fill="#e2e8f0" />
              </svg>
            </div>

            {/* Radar Radius Circle */}
            <div className="relative z-10 w-64 h-64 rounded-full border-2 border-dashed border-gray-400/70 bg-black/5 flex items-center justify-center">
              <div className="w-44 h-44 rounded-full border border-gray-300/80 bg-white/10 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-black/5 animate-pulse" />
              </div>
            </div>

            {/* Price Tag Marker 1: Top Right */}
            <div 
              onClick={() => setActivePin(1)}
              className={`absolute top-16 right-16 z-20 transition-transform cursor-pointer ${activePin === 1 ? 'scale-105' : 'opacity-90 hover:opacity-100'}`}
            >
              <div className="bg-black text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border border-white/20">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>$190,000</span>
              </div>
              <div className="w-6 h-6 rounded-full bg-white border-2 border-black flex items-center justify-center text-[10px] font-extrabold text-black mx-auto mt-1 shadow-sm">
                1
              </div>
            </div>

            {/* Price Tag Marker 2: Center Left */}
            <div 
              onClick={() => setActivePin(2)}
              className={`absolute top-36 left-20 z-20 transition-transform cursor-pointer ${activePin === 2 ? 'scale-105' : 'opacity-90 hover:opacity-100'}`}
            >
              <div className="w-6 h-6 rounded-full bg-white border-2 border-black flex items-center justify-center text-[10px] font-extrabold text-black mx-auto mb-1 shadow-sm">
                2
              </div>
              <div className="bg-white text-gray-950 text-[11px] font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border border-gray-200">
                <span>$238,000</span>
              </div>
            </div>

            {/* Price Tag Marker 3: Bottom Center */}
            <div className="absolute bottom-16 left-32 z-20">
              <div className="w-6 h-6 rounded-full bg-white border-2 border-black flex items-center justify-center text-[10px] font-extrabold text-black mx-auto mb-1 shadow-sm">
                3
              </div>
            </div>

            {/* Compass badge in corner */}
            <div className="absolute top-4 left-4 z-20 bg-white/80 backdrop-blur-xs p-1.5 rounded-full border border-gray-200">
              <Compass className="w-4 h-4 text-gray-700" />
            </div>
          </div>
        </div>

        {/* Right Side: Copy & Button */}
        <div className="w-full lg:w-1/2 flex flex-col items-start gap-4">
          <h3 className="text-3xl sm:text-4xl font-medium tracking-tight text-gray-950 leading-tight">
            Discover Best Properties Tailored to You
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 max-w-lg leading-relaxed">
            Explore our curated travel and residency packages this month with options designed for every traveler and investor looking for unmatched serenity.
          </p>
          <a
            href="#explore-map"
            className="mt-2 inline-flex items-center gap-2 bg-[#0f172a] hover:bg-black text-white text-xs font-semibold px-6 py-3 rounded-full transition-all shadow-sm cursor-pointer"
          >
            <span>Explore on Map</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
