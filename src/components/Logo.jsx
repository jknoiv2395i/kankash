import React from 'react';

export default function Logo({ className = '', variant = 'dark' }) {
  const isLight = variant === 'light';

  return (
    <a href="#" className={`flex items-center gap-2.5 group select-none ${className}`}>
      {/* Authentic Human-Crafted 'K' Emblem - Exactly matching reference image */}
      <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0c1220] group-hover:bg-[#070b14] transition-all flex items-center justify-center shadow-xs shrink-0 select-none">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 sm:w-5.5 sm:h-5.5"
        >
          {/* Vertical pillar / architectural stem with smooth rounded caps */}
          <line
            x1="11.5"
            y1="8"
            x2="11.5"
            y2="28"
            stroke="white"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Upper diagonal arm */}
          <line
            x1="13.5"
            y1="18"
            x2="23"
            y2="8.5"
            stroke="white"
            strokeWidth="2.7"
            strokeLinecap="round"
          />

          {/* Lower diagonal arm */}
          <line
            x1="13.5"
            y1="18"
            x2="23"
            y2="27.5"
            stroke="white"
            strokeWidth="2.7"
            strokeLinecap="round"
          />

          {/* Warm golden/amber accent dot nestled in the K fork */}
          <circle cx="21" cy="18" r="1.8" fill="#f59e0b" />
        </svg>

        {/* Ambient subtle glass highlight */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center tracking-tight">
          <span className={`text-[1.12rem] font-black tracking-[0.06em] uppercase ${isLight ? 'text-white' : 'text-[#071329]'}`}>
            KANAKSH
          </span>
          <span className={`text-[1.12rem] font-light tracking-[0.06em] uppercase ml-1.5 ${isLight ? 'text-amber-400' : 'text-amber-600'}`}>
            GROUP
          </span>
        </div>
        <span className={`text-[7.5px] font-bold tracking-[0.08em] uppercase mt-1 ${isLight ? 'text-amber-400' : 'text-slate-500'}`}>
          Ready Spaces. Reliable Support.
        </span>
      </div>
    </a>
  );
}
