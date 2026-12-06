import React, { useState } from 'react';
import { ChevronDown, Menu, X, Upload } from 'lucide-react';
import Logo from './Logo';

export default function Navbar({ onOpenInquiry }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Properties', href: '#properties', hasChevron: true },
    { name: 'Services', href: '#services', badge: '6' },
    { name: 'About', href: '#about' },
    { name: 'Why Us', href: '#why-choose-us', hasChevron: true },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className="w-full bg-white sticky top-0 z-40">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Logo />

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-xs font-medium text-neutral-800 hover:text-[#111111] transition-colors inline-flex items-center gap-1.5"
              >
                <span>{item.name}</span>
                {item.hasChevron && <ChevronDown className="w-3 h-3 text-neutral-500" />}
                {item.badge && (
                  <span className="bg-[#111111] text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-[2px] leading-none">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={() => onOpenInquiry({})}
            className="inline-flex items-center gap-2 bg-white hover:bg-neutral-50 border border-neutral-200 text-[#111111] text-xs font-medium px-4 py-2 rounded-[3px] transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-neutral-600" />
            <span>Make a request</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-neutral-800 hover:bg-neutral-100 rounded-[3px]"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-neutral-100 px-4 py-4 flex flex-col gap-1">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-50 rounded-[3px] flex items-center justify-between"
            >
              <span>{item.name}</span>
              {item.badge && (
                <span className="bg-[#111111] text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-[2px]">
                  {item.badge}
                </span>
              )}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenInquiry({});
            }}
            className="mt-2 w-full bg-[#111111] text-white text-xs font-medium py-2.5 rounded-[3px] cursor-pointer"
          >
            Make a request
          </button>
        </div>
      )}
    </header>
  );
}
