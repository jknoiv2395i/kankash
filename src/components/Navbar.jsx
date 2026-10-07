import React, { useState } from 'react';
import { Search, ChevronDown, ArrowRight, Menu, X } from 'lucide-react';

import Logo from './Logo';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Scope of Work', href: '#scope-of-work' },
    { name: 'Ready Spaces', href: '#properties' },
    { name: 'Workspaces', href: '#properties' },
    { name: 'Guest Houses', href: '#properties' },
  ];

  return (
    <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
      <div className="flex items-center justify-between">
        {/* Kanaksh Group Logo */}
        <Logo />

        {/* Desktop Nav Items in Centered Capsule */}
        <nav className="hidden md:flex items-center bg-white/90 backdrop-blur-md border border-gray-200/90 rounded-full px-2 py-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setActiveTab(item.name)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === item.name
                  ? 'bg-[#0a1835] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/70'
              }`}
            >
              <span>{item.name}</span>
            </a>
          ))}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#scope-of-work"
            className="inline-flex items-center gap-2 bg-[#0a1835] hover:bg-slate-900 text-white text-xs font-bold px-5 py-2.5 rounded-full transition-all shadow-sm"
          >
            <span>Request Corporate RFP</span>
            <div className="w-4 h-4 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center">
              <ArrowRight className="w-2.5 h-2.5" />
            </div>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 bg-white border border-gray-200 rounded-2xl p-4 shadow-lg flex flex-col gap-2 animate-in fade-in slide-in-from-top-2">
          {navLinks.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setActiveTab(item.name);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${
                activeTab === item.name ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span>{item.name}</span>
              {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
            </button>
          ))}
          <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
            <button className="flex items-center gap-2 text-sm text-gray-600 font-medium py-2">
              <Search className="w-4 h-4" />
              <span>Search properties</span>
            </button>
            <button className="bg-gray-900 text-white text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-1.5">
              <span>Sign In</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
