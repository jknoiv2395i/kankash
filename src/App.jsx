import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CityDiscoverySection from './components/CityDiscoverySection';
import TailoredSection from './components/TailoredSection';
import MapSection from './components/MapSection';
import TestimonialsSection from './components/TestimonialsSection';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafbfc] text-[#111827] flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Flow */}
      <main className="flex-1 w-full overflow-hidden">
        {/* Hero Section */}
        <HeroSection />

        {/* Discover & Book Beautiful City's */}
        <CityDiscoverySection />

        {/* Discover Best Properties Tailored to You with Filters & Listings */}
        <TailoredSection />

        {/* Radar Map Preview Section */}
        <MapSection />

        {/* Testimonials & Stats (94%) */}
        <TestimonialsSection />

        {/* Find Your Dream Home Faster CTA */}
        <CtaBanner />
      </main>

      {/* Multi-Column Footer */}
      <Footer />
    </div>
  );
}
