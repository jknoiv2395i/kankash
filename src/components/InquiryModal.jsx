import React, { useState } from 'react';
import { X, CheckCircle2, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { corporateBrand } from '../data/propertiesData';

export default function InquiryModal({ isOpen, onClose, initialContext }) {
  const [propertyType, setPropertyType] = useState(initialContext?.category || 'Open Land');
  const [transactionType, setTransactionType] = useState(initialContext?.transaction || 'Sale');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const subjectLine = encodeURIComponent(
    `Property Inquiry — ${propertyType} (${transactionType})${initialContext?.title ? ` | ${initialContext.title}` : ''}`
  );
  const bodyLines = encodeURIComponent(
    `Name / Company: ${name}\nEmail: ${email}\nPhone: ${phone}\nProperty Type: ${propertyType}\nTransaction: ${transactionType}\nRequirements: ${message || 'Please share available options.'}`
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg border border-neutral-200 rounded-[4px] shadow-2xl relative p-6 sm:p-8 max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 border border-neutral-200 hover:bg-neutral-100 text-neutral-700 flex items-center justify-center rounded-[3px] cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-neutral-100 border border-neutral-200 flex items-center justify-center rounded-[4px] text-[#111111]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-medium text-[#111111]">Inquiry Prepared</h3>
            <p className="text-xs text-neutral-600 mt-2 max-w-sm mx-auto leading-relaxed">
              Send your requirement directly via your email client to our Jaipur consultancy desk, or reach any of our official mail IDs below.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {corporateBrand.emails.map((item) => (
                <a
                  key={item.address}
                  href={`mailto:${item.address}?subject=${subjectLine}&body=${bodyLines}`}
                  className="inline-flex items-center gap-1.5 bg-[#111111] hover:bg-neutral-800 text-white text-xs font-medium px-3.5 py-2 rounded-[3px] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email {item.address}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-6 text-xs text-neutral-500 hover:text-[#111111] underline cursor-pointer"
            >
              Close window
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-5 pr-8">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-500 block mb-1">
                Kanaksh Group Consultancy Desk
              </span>
              <h3 className="text-xl font-medium tracking-tight text-[#111111]">
                {initialContext?.title ? initialContext.title : 'Make a Property Request'}
              </h3>
              <p className="text-xs text-neutral-500 mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{corporateBrand.address}</span>
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-3.5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-neutral-700 mb-1">
                    Property Category
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 bg-white border border-neutral-200 rounded-[3px] focus:border-[#111111] focus:outline-none"
                  >
                    <option value="Open Land">Open Land</option>
                    <option value="Flats">Flats</option>
                    <option value="Warehouses">Warehouses</option>
                    <option value="Industrial Land & Plots">Industrial Land &amp; Plots</option>
                    <option value="Casting Yards & Infrastructure">Casting Yards &amp; Infrastructure</option>
                    <option value="Guest Houses & Accommodation">Guest Houses &amp; Accommodation</option>
                    <option value="Project Camps & Open Land">Project Camps &amp; Open Land</option>
                    <option value="Commercial & Investment">Commercial &amp; Investment Properties</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-neutral-700 mb-1">
                    Transaction Type
                  </label>
                  <select
                    value={transactionType}
                    onChange={(e) => setTransactionType(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 bg-white border border-neutral-200 rounded-[3px] focus:border-[#111111] focus:outline-none"
                  >
                    <option value="Sale">Sale</option>
                    <option value="Purchase">Purchase</option>
                    <option value="Lease">Lease</option>
                    <option value="Rent">Rent</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-neutral-700 mb-1">
                    Name / Organization
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or company"
                    className="w-full text-xs px-3 py-2.5 border border-neutral-200 rounded-[3px] focus:border-[#111111] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-neutral-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="w-full text-xs px-3 py-2.5 border border-neutral-200 rounded-[3px] focus:border-[#111111] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-neutral-700 mb-1">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full text-xs px-3 py-2.5 border border-neutral-200 rounded-[3px] focus:border-[#111111] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-neutral-700 mb-1">
                  Requirement Details
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Area required, preferred location, purpose (factory, casting yard, warehouse, flats), or timeline..."
                  className="w-full text-xs px-3 py-2.5 border border-neutral-200 rounded-[3px] focus:border-[#111111] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#111111] hover:bg-neutral-800 text-white text-xs font-medium py-3 rounded-[3px] transition-colors cursor-pointer"
              >
                Continue to Email Inquiry
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-neutral-100">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                Direct Mail IDs
              </span>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                {corporateBrand.emails.map((item) => (
                  <a
                    key={item.address}
                    href={`mailto:${item.address}`}
                    className="text-neutral-700 hover:text-[#111111] underline underline-offset-2"
                  >
                    {item.address}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
