import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, X, Send } from 'lucide-react';

export default function CtaBanner() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="cta-section" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 scroll-mt-20">
      
      {/* Symmetrical Layered Portal CTA Card - Exactly matching reference image */}
      <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-[#4d8cf4] min-h-[260px] sm:min-h-[300px] flex items-center justify-center text-center shadow-[0_20px_50px_rgba(77,140,244,0.3)] p-6 sm:p-10 select-none">
        
        {/* Left Flanking Concentric Layered Boxes (SVG Vector) */}
        <div className="absolute left-0 inset-y-0 w-32 sm:w-48 md:w-64 lg:w-72 flex items-center pointer-events-none select-none overflow-hidden">
          <svg
            className="w-full h-full"
            viewBox="0 0 200 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMinYMid meet"
          >
            {/* Layer 1 (Outermost subtle tint) */}
            <rect x="-60" y="24" width="175" height="192" rx="18" fill="white" fillOpacity="0.10" />
            {/* Layer 2 */}
            <rect x="-60" y="44" width="148" height="152" rx="16" fill="white" fillOpacity="0.16" />
            {/* Layer 3 */}
            <rect x="-60" y="64" width="122" height="112" rx="14" fill="white" fillOpacity="0.25" />
            {/* Layer 4 (Bright white frame outer) */}
            <rect x="-60" y="82" width="98" height="76" rx="12" fill="white" fillOpacity="0.75" />
            {/* Layer 5 (Innermost tunnel core opening) */}
            <rect x="-60" y="94" width="76" height="52" rx="8" fill="#4d8cf4" />
          </svg>
        </div>

        {/* Right Flanking Concentric Layered Boxes (SVG Vector) - Symmetrically Mirrored */}
        <div className="absolute right-0 inset-y-0 w-32 sm:w-48 md:w-64 lg:w-72 flex items-center justify-end pointer-events-none select-none overflow-hidden">
          <svg
            className="w-full h-full"
            viewBox="0 0 200 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMaxYMid meet"
          >
            {/* Layer 1 (Outermost subtle tint) */}
            <rect x="85" y="24" width="175" height="192" rx="18" fill="white" fillOpacity="0.10" />
            {/* Layer 2 */}
            <rect x="112" y="44" width="148" height="152" rx="16" fill="white" fillOpacity="0.16" />
            {/* Layer 3 */}
            <rect x="138" y="64" width="122" height="112" rx="14" fill="white" fillOpacity="0.25" />
            {/* Layer 4 (Bright white frame outer) */}
            <rect x="162" y="82" width="98" height="76" rx="12" fill="white" fillOpacity="0.75" />
            {/* Layer 5 (Innermost tunnel core opening) */}
            <rect x="184" y="94" width="76" height="52" rx="8" fill="#4d8cf4" />
          </svg>
        </div>

        {/* Center Content: Exact Typography & Button from Reference */}
        <div className="relative z-10 max-w-xl mx-auto px-4 flex flex-col items-center justify-center">
          
          {/* Main Headline */}
          <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-bold text-white tracking-tight leading-tight">
            Security, built into every layer.
          </h2>

          {/* Subtitle */}
          <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-white/90 font-normal leading-relaxed max-w-md">
            Designed to meet modern security and compliance requirements.
          </p>

          {/* Action Button: Exact white button with rounded corners and arrow */}
          <button
            type="button"
            onClick={() => {
              setModalOpen(true);
              setSubmitted(false);
            }}
            className="mt-6 inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-950 font-semibold text-xs sm:text-sm px-6 py-2.5 rounded-lg sm:rounded-xl shadow-[0_4px_14px_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)] transition-all hover:scale-[1.02] active:scale-[0.99] cursor-pointer"
          >
            <span>Get Started</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-950 stroke-[2.5]" />
          </button>

        </div>

      </div>

      {/* Interactive Modal triggered by Get Started */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150 text-slate-900">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 animate-in zoom-in-95 duration-150">
            {/* Close */}
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-200">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-950">Inquiry Received!</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto leading-relaxed">
                  Thank you for reaching out to <strong>Kanaksh Group</strong>. Our team will get in touch with you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-5 bg-slate-950 text-white text-xs font-semibold px-6 py-2 rounded-full hover:bg-slate-800 cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <div className="mb-4">
                  <span className="text-[10px] font-bold text-[#4d8cf4] uppercase tracking-wider block">
                    Kanaksh Group • Get Started
                  </span>
                  <h3 className="text-lg font-bold text-slate-950">Security & Compliance Consultation</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Connect with our infrastructure & facility security team.
                  </p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="flex flex-col gap-3"
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1">Company / Organization</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Acme Corp"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1">Work Email</label>
                    <input
                      required
                      type="email"
                      placeholder="name@company.com"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1">Requirements</label>
                    <textarea
                      rows={2}
                      placeholder="Tell us about your spaces, security, or compliance needs..."
                      className="w-full text-xs px-3.5 py-2 rounded-xl border border-slate-200 focus:border-black focus:outline-none resize-none"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="w-full bg-[#4d8cf4] hover:bg-blue-600 text-white text-xs font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Request</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

    </section>
  );
}
