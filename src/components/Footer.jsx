import React from 'react';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import { corporateBrand } from '../data/propertiesData';

const CURRENT_YEAR = 2026;

export default function Footer({ onOpenInquiry }) {
  return (
    <footer id="contact" className="w-full bg-[#f5f5f5] border-t border-neutral-200/80 pt-12 pb-10 scroll-mt-16">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Headline Left + Address & Official Mail IDs Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-neutral-200/80 items-start">
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#111111] leading-snug max-w-md">
              {corporateBrand.headline}
            </h2>
          </div>

          <div className="lg:col-span-6 bg-white border border-neutral-200/80 rounded-[4px] p-5">
            <div className="flex items-center justify-between gap-4 mb-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
                Contact &amp; Address
              </span>
              <button
                type="button"
                onClick={() => onOpenInquiry({})}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#111111] hover:underline cursor-pointer"
              >
                <span>Make a request</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-start gap-2 text-xs text-neutral-700 mb-3.5">
              <MapPin className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
              <span>{corporateBrand.address}</span>
            </div>

            <div className="pt-3 border-t border-neutral-100 flex flex-wrap gap-2">
              {corporateBrand.emails.map((item) => (
                <a
                  key={item.address}
                  href={`mailto:${item.address}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 px-3 py-1.5 rounded-[3px] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-neutral-500" />
                  <span>{item.address}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Minimal Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-12 gap-8 py-8">
          <div className="lg:col-span-6">
            <Logo />
            <p className="text-xs text-neutral-500 mt-3 max-w-xs">
              {corporateBrand.tagline}
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2 text-xs text-neutral-600">
            <span className="block text-[11px] font-semibold text-[#111111] mb-2">
              Sale &amp; Rent
            </span>
            <ul className="space-y-1.5">
              <li>
                <a href="#properties" className="hover:text-[#111111] transition-colors">Open Land</a>
              </li>
              <li>
                <a href="#properties" className="hover:text-[#111111] transition-colors">Flats</a>
              </li>
              <li>
                <a href="#properties" className="hover:text-[#111111] transition-colors">Warehouses</a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2 text-xs text-neutral-600">
            <span className="block text-[11px] font-semibold text-[#111111] mb-2">
              Company
            </span>
            <ul className="space-y-1.5">
              <li>
                <a href="#services" className="hover:text-[#111111] transition-colors">Services</a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#111111] transition-colors">About</a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-[#111111] transition-colors">Why Us</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#111111] transition-colors">Contact</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-5 border-t border-neutral-200/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-neutral-500">
          <span>© {CURRENT_YEAR} Kanaksh Group. All rights reserved.</span>
          <span>{corporateBrand.secondaryTagline}</span>
        </div>
      </div>
    </footer>
  );
}
