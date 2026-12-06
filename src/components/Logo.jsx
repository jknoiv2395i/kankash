import React from 'react';

export default function Logo({ className = '' }) {
  return (
    <a href="#" className={`inline-flex items-center gap-2.5 group select-none ${className}`}>
      <div className="flex flex-col leading-[0.95] tracking-[-0.02em]">
        <span className="text-[13px] font-bold uppercase text-[#111111]">
          KANAKSH
        </span>
        <span className="text-[13px] font-bold uppercase text-[#111111]">
          GROUP
        </span>
      </div>
    </a>
  );
}
