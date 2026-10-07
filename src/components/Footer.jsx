import React, { useState } from 'react';
import { 
  ArrowRight, 
  FileText, 
  CheckCircle2
} from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const [emailInput, setEmailInput] = useState('');
  const [signedUp, setSignedUp] = useState(false);
  const [contactModal, setContactModal] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  const handleSignUp = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSignedUp(true);
      setTimeout(() => setSignedUp(false), 4000);
      setEmailInput('');
    }
  };

  const industries = [
    'Automotive & Infra',
    'Energy & Utilities',
    'Industrial & EPC',
    'Technology & IT',
    'Manufacturing'
  ];

  const scopeLinks = [
    'Office Space Solutions',
    'Guest Houses & Stays',
    'Commercial Real Estate',
    'Facility Management',
    'Corporate Relocation'
  ];

  const companyLinks = [
    'About Us',
    'Ready Spaces',
    'Scope of Work',
    'Contact Us',
    'Client Stories'
  ];

  const connectLinks = [
    { name: 'X.com', href: 'https://x.com', icon: '𝕏' },
    { name: 'Instagram', href: 'https://instagram.com', icon: '📷' },
    { name: 'Facebook', href: 'https://facebook.com', icon: '📘' },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: '💼' }
  ];

  return (
    <footer className="w-full relative overflow-hidden bg-gradient-to-b from-[#131b40] via-[#0f1738] to-[#0a0f26] text-white pt-20 pb-16 mt-16">
      
      {/* Background Ambient Silky Wave Lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft radial blue orb */}
        <div className="absolute -top-32 left-1/4 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[160px]" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ========================================================================= */}
        {/* TOP CTA HERO SECTION (Replicated with precision from reference image)      */}
        {/* ========================================================================= */}
        <div className="max-w-4xl mx-auto mb-16">
          
          {/* Top Document / File Icon Badge */}
          <div className="w-9 h-9 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/90 mb-6 shadow-sm">
            <FileText className="w-4 h-4" />
          </div>

          {/* Big Bold Headline */}
          <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-tight text-white leading-[1.18]">
            Focus On Your Core Operations. <br />
            We’ll Handle The Spaces.
          </h2>

          {/* Supporting Subtitle */}
          <p className="mt-4 text-xs sm:text-sm text-blue-100/75 leading-relaxed max-w-xl font-normal">
            We're here to help your organization deploy seamlessly. Get in touch with us today to discuss ready workspaces, corporate guest houses, and turnkey project facilities.
          </p>

          {/* Fast Newsletter / Sign Up Bar */}
          <form 
            onSubmit={handleSignUp}
            className="mt-8 flex items-stretch max-w-md w-full rounded-md overflow-hidden bg-white/10 backdrop-blur-md border border-white/20 shadow-xl focus-within:border-white/50 transition-colors"
          >
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Enter Your Mail..."
              className="flex-1 bg-transparent px-4 py-3 text-xs sm:text-sm text-white placeholder-blue-200/50 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-white hover:bg-slate-100 text-slate-950 text-xs sm:text-sm font-bold px-6 py-3 transition-colors cursor-pointer shrink-0"
            >
              Sign Up
            </button>
            <button
              type="submit"
              aria-label="Submit"
              className="bg-[#0c183b] hover:bg-[#122355] text-white px-3.5 flex items-center justify-center transition-colors border-l border-white/20 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {signedUp && (
            <div className="text-xs text-emerald-300 font-semibold mt-2.5 flex items-center gap-1.5 animate-in fade-in">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Thank you! We have added your email for updates.</span>
            </div>
          )}

        </div>

        {/* ========================================================================= */}
        {/* WHITE MULTI-COLUMN FOOTER CARD (Replicated with precision from image)      */}
        {/* ========================================================================= */}
        <div className="w-full max-w-6xl mx-auto bg-white rounded-2xl sm:rounded-3xl p-8 sm:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] text-slate-900 relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            
            {/* Left Brand Column */}
            <div className="lg:col-span-4 flex flex-col justify-between pr-0 lg:pr-6">
              <div>
                <Logo />

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 mt-6 leading-tight max-w-xs">
                  The Architect Of Ready Spaces & Support.
                </h3>
              </div>

              {/* Get In Touch Button with attached arrow block */}
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setContactModal(true)}
                  className="inline-flex items-stretch rounded-md overflow-hidden shadow-sm group cursor-pointer"
                >
                  <span className="bg-[#0f1d4a] group-hover:bg-[#162968] text-white text-xs font-bold px-6 py-3 transition-colors flex items-center justify-center">
                    Get In Touch
                  </span>
                  <span className="bg-[#0a1435] group-hover:bg-[#101f4f] text-white px-3.5 flex items-center justify-center transition-colors border-l border-white/10">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </button>
              </div>
            </div>

            {/* Right 4 Navigation Columns with Clean Vertical Dividers */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
              
              {/* Column 1: Industries */}
              <div className="border-l border-gray-200/80 pl-5 sm:pl-6">
                <h4 className="text-xs font-bold text-slate-950 tracking-wide mb-4">
                  Industries
                </h4>
                <ul className="flex flex-col gap-2.5 text-xs text-slate-600">
                  {industries.map((item) => (
                    <li key={item}>
                      <a href="#properties" className="hover:text-slate-950 transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: Scope of Work */}
              <div className="border-l border-gray-200/80 pl-5 sm:pl-6">
                <h4 className="text-xs font-bold text-slate-950 tracking-wide mb-4">
                  Scope of Work
                </h4>
                <ul className="flex flex-col gap-2.5 text-xs text-slate-600">
                  {scopeLinks.map((item) => (
                    <li key={item}>
                      <a href="#scope-of-work" className="hover:text-slate-950 transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Company */}
              <div className="border-l border-gray-200/80 pl-5 sm:pl-6">
                <h4 className="text-xs font-bold text-slate-950 tracking-wide mb-4">
                  Company
                </h4>
                <ul className="flex flex-col gap-2.5 text-xs text-slate-600">
                  {companyLinks.map((item) => (
                    <li key={item}>
                      <a href="#home" className="hover:text-slate-950 transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Connect */}
              <div className="border-l border-gray-200/80 pl-5 sm:pl-6">
                <h4 className="text-xs font-bold text-slate-950 tracking-wide mb-4">
                  Connect
                </h4>
                <ul className="flex flex-col gap-2.5 text-xs text-slate-600">
                  {connectLinks.map((link) => (
                    <li key={link.name}>
                      <a 
                        href={link.href}
                        target="_blank" 
                        rel="noreferrer"
                        className="hover:text-slate-950 transition-colors flex items-center gap-1.5"
                      >
                        <span className="text-[11px] opacity-75">{link.icon}</span>
                        <span>{link.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

          {/* Sub-footer inside the card */}
          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-4 sm:gap-6">
              <a href="#privacy" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
              <a href="#terms" className="hover:text-slate-900 transition-colors">Terms of Use</a>
              <a href="#cookies" className="hover:text-slate-900 transition-colors">Cookie Consent</a>
            </div>
            <div>
              <span>© {new Date().getFullYear()} Kanaksh Group. All rights reserved.</span>
            </div>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* BOTTOM HORIZONTAL PERSPECTIVE LINES (Directly matching reference image)    */}
        {/* ========================================================================= */}
        <div className="mt-12 max-w-5xl mx-auto flex flex-col gap-1.5 opacity-30 pointer-events-none">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
          <div className="w-[95%] mx-auto h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
          <div className="w-[90%] mx-auto h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
          <div className="w-[82%] mx-auto h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
          <div className="w-[72%] mx-auto h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
        </div>

      </div>

      {/* Quick Get In Touch Modal */}
      {contactModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150 text-slate-900">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 animate-in zoom-in-95 duration-150">
            <button
              onClick={() => setContactModal(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center cursor-pointer transition-colors"
            >
              ✕
            </button>

            {inquirySent ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-950">Message Sent!</h3>
                <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
                  Thank you for contacting Kanaksh Group. We will get in touch with you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContactModal(false);
                    setInquirySent(false);
                  }}
                  className="mt-5 bg-black text-white text-xs font-semibold px-6 py-2 rounded-full cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-bold text-gray-950 mb-1">Get In Touch</h3>
                <p className="text-xs text-gray-500 mb-4">
                  Speak with Kanaksh Group about ready spaces and support solutions.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setInquirySent(true);
                  }}
                  className="flex flex-col gap-3"
                >
                  <div>
                    <label className="block text-xs font-semibold text-gray-800 mb-1">Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Your Name"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-800 mb-1">Company / Email</label>
                    <input
                      required
                      type="email"
                      placeholder="name@company.com"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-800 mb-1">Space Requirements</label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your team size, required locations, or facilities..."
                      className="w-full text-xs px-3.5 py-2 rounded-xl border border-gray-200 focus:border-black focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full bg-[#0f1d4a] hover:bg-[#162968] text-white text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Submit Inquiry</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

    </footer>
  );
}
