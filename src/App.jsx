import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PropertiesExplorerSection from './components/PropertiesExplorerSection';
import ServicesSection from './components/ServicesSection';
import AboutWhySection from './components/AboutWhySection';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';

export default function App() {
  const [inquiryState, setInquiryState] = useState({
    isOpen: false,
    context: null
  });

  const openInquiry = (context = {}) => {
    setInquiryState({
      isOpen: true,
      context
    });
  };

  const closeInquiry = () => {
    setInquiryState({
      isOpen: false,
      context: null
    });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#111111] flex flex-col">
      <Navbar onOpenInquiry={openInquiry} />

      <main className="flex-1 w-full">
        <HeroSection onOpenInquiry={openInquiry} />

        <PropertiesExplorerSection onOpenInquiry={openInquiry} />

        <ServicesSection onOpenInquiry={openInquiry} />

        <AboutWhySection onOpenInquiry={openInquiry} />

        <CtaBanner onOpenInquiry={openInquiry} />
      </main>

      <Footer onOpenInquiry={openInquiry} />

      <InquiryModal
        key={inquiryState.isOpen ? JSON.stringify(inquiryState.context) : 'closed'}
        isOpen={inquiryState.isOpen}
        onClose={closeInquiry}
        initialContext={inquiryState.context}
      />
    </div>
  );
}
