import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  HardHat, 
  BedDouble, 
  Landmark, 
  Settings, 
  Handshake, 
  ArrowUpRight, 
  CheckCircle2, 
  Star, 
  MapPin, 
  Search, 
  ChevronRight, 
  PhoneCall, 
  X, 
  Calendar, 
  Briefcase, 
  Users, 
  ShieldCheck, 
  Check, 
  Maximize2, 
  FileText,
  Layers,
  ChevronLeft,
  Share2,
  Heart,
  Globe2,
  Sparkles
} from 'lucide-react';
import { 
  corporateBrand, 
  scopeOfWorkPillars, 
  featuredCorporateSpace, 
  corporatePropertiesList 
} from '../data/propertiesData';
import Logo from './Logo';

export default function TailoredSection() {
  // State for Scope of Work Modal
  const [selectedPillar, setSelectedPillar] = useState(null);

  // Filter States for Ready Spaces Explorer
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [activePropertyModal, setActivePropertyModal] = useState(null);
  const [rfpSubmitted, setRfpSubmitted] = useState(false);
  const [heroImgIndex, setHeroImgIndex] = useState(0);
  const [likedSpaces, setLikedSpaces] = useState({});
  const [copiedToast, setCopiedToast] = useState(false);

  // Available locations
  const locations = ['All', 'NCR / Delhi', 'Gurugram', 'Mumbai', 'Bengaluru', 'Greater Noida', 'Gujarat'];

  // Filter properties
  const filteredSpaces = useMemo(() => {
    return corporatePropertiesList.filter(item => {
      // Category filter
      if (activeCategory === 'Workspaces' && item.category !== 'Office Space Solutions') return false;
      if (activeCategory === 'Guest Houses' && item.category !== 'Guest Houses & Accommodation') return false;
      if (activeCategory === 'Commercial' && item.category !== 'Commercial Property & Real Estate') return false;
      if (activeCategory === 'Relocation' && item.category !== 'Corporate Relocation Support') return false;

      // Location filter
      if (selectedLocation !== 'All' && !item.location.toLowerCase().includes(selectedLocation.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [activeCategory, selectedLocation]);

  // Handle Share link copy
  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2200);
  };

  // Toggle favorite space
  const toggleLike = (id) => {
    setLikedSpaces(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Icon mapping helper
  const renderPillarIcon = (iconName, className = "w-5 h-5") => {
    switch (iconName) {
      case 'Building2': return <Building2 className={className} />;
      case 'HardHat': return <HardHat className={className} />;
      case 'BedDouble': return <BedDouble className={className} />;
      case 'Landmark': return <Landmark className={className} />;
      case 'Settings': return <Settings className={className} />;
      case 'Handshake': return <Handshake className={className} />;
      default: return <Briefcase className={className} />;
    }
  };

  const allFeaturedPhotos = [
    featuredCorporateSpace.mainImg,
    ...featuredCorporateSpace.subImages
  ];

  return (
    <section id="scope-of-work" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-4 sm:pb-6 scroll-mt-20">
      
      {/* ========================================================================= */}
      {/* 1. CORPORATE SCOPE OF WORK BANNER (Harmonized with Clean Light Theme)      */}
      {/* ========================================================================= */}
      <div className="relative rounded-[2.5rem] overflow-hidden bg-[#f4f5f6] border border-gray-200/80 shadow-2xs mb-16 p-6 sm:p-10 lg:p-12 text-[#111827]">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Brand, Headline, Subheadline & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Brand Logo & Slogan Header */}
              <div className="mb-5">
                <Logo />
              </div>

              {/* Main Headline */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-gray-950 leading-[1.2] mb-3.5">
                {corporateBrand.headline}
              </h2>

              {/* Subheadline */}
              <p className="text-xs sm:text-sm text-gray-600 max-w-xl leading-relaxed mb-6 font-normal">
                {corporateBrand.subheadline}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActivePropertyModal(featuredCorporateSpace);
                    setRfpSubmitted(false);
                  }}
                  className="bg-black hover:bg-gray-800 text-white text-xs font-semibold px-6 py-2.5 rounded-full flex items-center gap-2 transition-all cursor-pointer shadow-xs"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Request Corporate Proposal</span>
                </button>
                
                <a
                  href="#properties"
                  className="bg-white hover:bg-gray-50 text-gray-900 font-semibold text-xs px-5 py-2.5 rounded-full border border-gray-300 flex items-center gap-2 transition-all cursor-pointer shadow-2xs"
                >
                  <span>Explore Available Spaces</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-600" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: "Our Scope of Work" Checklist Card */}
          <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-2xl p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-100 mb-3">
              <span className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                Our Scope of Work
              </span>
              <span className="text-[10px] font-semibold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                6 Core Pillars
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              {scopeOfWorkPillars.map((pillar) => (
                <div 
                  key={pillar.id}
                  onClick={() => setSelectedPillar(pillar)}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group"
                >
                  <div className="w-7 h-7 rounded-lg bg-gray-100 border border-gray-200/70 flex items-center justify-center text-gray-800 shrink-0 group-hover:bg-black group-hover:text-white transition-colors">
                    {renderPillarIcon(pillar.iconName, "w-3.5 h-3.5")}
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-gray-950 transition-colors truncate">
                    {pillar.title}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400 ml-auto group-hover:translate-x-0.5 transition-transform" />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. THE 6 SCOPE OF WORK PILLARS                                            */}
      {/* ========================================================================= */}
      <div className="mb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-800 text-[11px] font-semibold uppercase tracking-wider mb-2 shadow-2xs">
              <Briefcase className="w-3 h-3 text-gray-600" />
              <span>Full-Spectrum Solutions</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-gray-950">
              Our Core Scope of Work
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-xl">
              From turnkey workspaces and executive accommodations to on-ground project support and facility management.
            </p>
          </div>

          <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-full shrink-0">
            6 Specialized Capabilities
          </span>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scopeOfWorkPillars.map((pillar) => (
            <div
              key={pillar.id}
              onClick={() => setSelectedPillar(pillar)}
              className="bg-white border border-gray-200/90 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group cursor-pointer"
            >
              {/* Top Image */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-gray-100">
                <img
                  src={pillar.img}
                  alt={pillar.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category Pill */}
                <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-xs text-white text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {pillar.badge}
                </div>

                {/* Circular Black Icon Badge */}
                <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black text-white flex items-center justify-center shadow-xs group-hover:bg-gray-800 transition-colors">
                  {renderPillarIcon(pillar.iconName, "w-4 h-4")}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-base font-bold text-gray-950 mb-1.5 group-hover:text-gray-700 transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>

                {/* Action Link */}
                <div className="mt-4 pt-3.5 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-gray-900 group-hover:text-black transition-colors">
                  <span>Learn More</span>
                  <div className="w-6 h-6 rounded-full bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


      {/* ========================================================================= */}
      {/* 3. READY SPACES & COMMERCIAL PROPERTIES EXPLORER                           */}
      {/* ========================================================================= */}
      <div id="properties" className="pt-4 scroll-mt-20">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-800 text-[11px] font-semibold uppercase tracking-wider mb-2 shadow-2xs">
              <Landmark className="w-3 h-3 text-gray-700" />
              <span>Ready Spaces Portfolio</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-gray-950">
              Available Workspaces & Accommodations
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-xl">
              Fully furnished, enterprise-grade facilities ready for immediate team occupation and operations.
            </p>
          </div>

          {/* Quick Filter Capsule */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-gray-500">Region:</span>
            <div className="relative">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                aria-label="Filter by region"
                className="appearance-none bg-white border border-gray-200 rounded-full px-4 py-1.5 pr-8 text-xs font-semibold text-gray-800 focus:outline-none cursor-pointer"
              >
                {locations.map(loc => (
                  <option key={loc} value={loc}>
                    {loc === 'All' ? 'All Commercial Hubs' : loc}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8">
          {[
            { id: 'All', label: 'All Ready Spaces' },
            { id: 'Workspaces', label: 'Office Spaces & Workspaces' },
            { id: 'Guest Houses', label: 'Executive Guest Houses' },
            { id: 'Commercial', label: 'Commercial Real Estate' },
            { id: 'Relocation', label: 'Relocation Residences' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-black text-white shadow-xs'
                  : 'bg-white border border-gray-200 text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Flagship Highlight: Kanaksh Prime Executive Guest House & Campus */}
        <div className="bg-white border border-gray-200/90 rounded-3xl p-5 sm:p-8 shadow-xs mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Photo Showcase with Thumbnails */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="relative h-64 sm:h-84 rounded-2xl overflow-hidden bg-gray-100 group">
                <img
                  src={allFeaturedPhotos[heroImgIndex]}
                  alt={featuredCorporateSpace.name}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                
                {/* Top Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-black/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    FLAGSHIP CAMPUS
                  </span>
                  <span className="bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    <span>READY FOR TEAMS</span>
                  </span>
                </div>

                {/* Rating Badge */}
                <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{featuredCorporateSpace.rating}</span>
                  <span className="text-gray-300 font-normal">({featuredCorporateSpace.reviewsCount} reviews)</span>
                </div>
              </div>

              {/* Sub Thumbnail Selector */}
              <div className="grid grid-cols-4 gap-2">
                {allFeaturedPhotos.map((photo, i) => (
                  <div
                    key={i}
                    onClick={() => setHeroImgIndex(i)}
                    className={`h-16 rounded-xl overflow-hidden cursor-pointer transition-all ${
                      heroImgIndex === i ? 'ring-2 ring-black ring-offset-1' : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={photo} alt="Thumbnail" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Information & Booking Capsule */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  <span>{featuredCorporateSpace.location}</span>
                </div>

                <h4 className="text-xl sm:text-2xl font-bold text-gray-950 mb-2">
                  {featuredCorporateSpace.name}
                </h4>

                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-2xl sm:text-3xl font-extrabold text-gray-950 font-mono">
                    {featuredCorporateSpace.price}
                  </span>
                  <span className="text-xs text-gray-500 font-semibold">{featuredCorporateSpace.priceUnit}</span>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  {featuredCorporateSpace.description}
                </p>

                {/* Campus Specs */}
                <div className="grid grid-cols-2 gap-2 mb-5">
                  <div className="bg-[#f4f5f6] border border-gray-200/60 rounded-xl p-2.5">
                    <span className="block text-[10px] font-semibold text-gray-500 uppercase">Capacity</span>
                    <span className="text-xs font-bold text-gray-950">{featuredCorporateSpace.specs.capacity}</span>
                  </div>
                  <div className="bg-[#f4f5f6] border border-gray-200/60 rounded-xl p-2.5">
                    <span className="block text-[10px] font-semibold text-gray-500 uppercase">Campus Area</span>
                    <span className="text-xs font-bold text-gray-950">{featuredCorporateSpace.specs.area}</span>
                  </div>
                  <div className="bg-[#f4f5f6] border border-gray-200/60 rounded-xl p-2.5">
                    <span className="block text-[10px] font-semibold text-gray-500 uppercase">Dining</span>
                    <span className="text-xs font-bold text-gray-950">{featuredCorporateSpace.specs.dining}</span>
                  </div>
                  <div className="bg-[#f4f5f6] border border-gray-200/60 rounded-xl p-2.5">
                    <span className="block text-[10px] font-semibold text-gray-500 uppercase">Security</span>
                    <span className="text-xs font-bold text-gray-950">{featuredCorporateSpace.specs.security}</span>
                  </div>
                </div>

                {/* Amenities Checklist */}
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-700 mb-6">
                  {featuredCorporateSpace.amenities.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 font-medium">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActivePropertyModal(featuredCorporateSpace);
                    setRfpSubmitted(false);
                  }}
                  className="flex-1 bg-black hover:bg-gray-800 text-white text-xs font-semibold py-3 px-5 rounded-full flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-gray-300" />
                  <span>Schedule Site Visit</span>
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share property"
                  className="p-3 rounded-full border border-gray-200 hover:bg-gray-50 text-gray-700 transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {copiedToast && (
                <div className="text-[11px] text-emerald-700 font-semibold mt-2 text-center">
                  Listing link copied to clipboard!
                </div>
              )}
            </div>

          </div>
        </div>

        {/* 3-Column Corporate Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSpaces.map((property) => (
            <div
              key={property.id}
              onClick={() => {
                setActivePropertyModal(property);
                setRfpSubmitted(false);
              }}
              className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group cursor-pointer"
            >
              {/* Photo */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <img
                  src={property.img}
                  alt={property.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute top-2.5 left-2.5 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                  {property.badge}
                </div>

                <div className="absolute bottom-2.5 left-2.5 bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-300" />
                  <span>{property.location}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider block mb-1">
                    {property.category}
                  </span>
                  
                  <h4 className="text-base font-bold text-slate-950 mb-1.5 group-hover:text-blue-900 transition-colors">
                    {property.name}
                  </h4>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
                    {property.tagline}
                  </p>

                  <div className="text-xs font-semibold text-slate-700 bg-slate-50 rounded-lg p-2 mb-2 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{property.specs}</span>
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-sm font-extrabold text-slate-950 font-mono">
                      {property.price}
                    </span>
                    <span className="text-[10px] text-slate-400 ml-1">{property.priceUnit}</span>
                  </div>

                  <span className="text-xs font-bold text-blue-950 group-hover:text-amber-600 flex items-center gap-1">
                    <span>Inquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 4. SCOPE OF WORK PILLAR MODAL / DETAILS DRAWER                           */}
      {/* ========================================================================= */}
      {selectedPillar && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            {/* Close */}
            <button
              onClick={() => setSelectedPillar(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#091b3d] text-amber-400 flex items-center justify-center shrink-0">
                {renderPillarIcon(selectedPillar.iconName, "w-6 h-6")}
              </div>
              <div>
                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">
                  Kanaksh Group Scope of Work
                </span>
                <h3 className="text-lg font-bold text-slate-950">{selectedPillar.title}</h3>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-48 mb-5 bg-slate-100">
              <img src={selectedPillar.img} alt={selectedPillar.title} className="w-full h-full object-cover" />
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              {selectedPillar.detailedDescription}
            </p>

            <div className="bg-slate-50 rounded-2xl p-4 mb-6">
              <span className="block text-xs font-bold text-slate-900 mb-2">Key Service Deliverables:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                {selectedPillar.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setActivePropertyModal({
                    name: `${selectedPillar.title} Inquiry`,
                    category: selectedPillar.category,
                    location: "Across India",
                    price: "Tailored Corporate Contract"
                  });
                  setSelectedPillar(null);
                  setRfpSubmitted(false);
                }}
                className="w-full bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold py-3 rounded-full flex items-center justify-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                <span>Request Scope of Work Proposal</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. CORPORATE RFP & SITE VISIT INQUIRY MODAL                               */}
      {/* ========================================================================= */}
      {activePropertyModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 animate-in zoom-in-95 duration-200">
            {/* Close */}
            <button
              onClick={() => setActivePropertyModal(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {rfpSubmitted ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-950">Corporate RFP Received!</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out to <strong>Kanaksh Group</strong>. Our Key Account Executive will contact your organization within 15 minutes to coordinate details.
                </p>
                <button
                  type="button"
                  onClick={() => setActivePropertyModal(null)}
                  className="mt-6 bg-slate-950 text-white text-xs font-bold px-6 py-2.5 rounded-full hover:bg-slate-800 cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <div className="mb-4">
                  <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block">
                    Kanaksh Group • Corporate Inquiry
                  </span>
                  <h3 className="text-base font-bold text-slate-950">{activePropertyModal.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{activePropertyModal.location}</span>
                  </p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setRfpSubmitted(true);
                  }}
                  className="flex flex-col gap-3"
                >
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Company / Organization Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Larsen & Toubro / Tata Projects"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-slate-900 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1">Contact Person</label>
                      <input
                        required
                        type="text"
                        placeholder="Your Name"
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-slate-900 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1">Work Email</label>
                      <input
                        required
                        type="email"
                        placeholder="name@company.com"
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1">Mobile / Direct Phone</label>
                      <input
                        required
                        type="tel"
                        placeholder="+91 98765 43210"
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-slate-900 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1">Team Size / Seats Needed</label>
                      <input
                        type="text"
                        placeholder="e.g. 50 Seats / 25 Suites"
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Preferred Move-in / Start Date</label>
                    <input
                      type="date"
                      defaultValue="2026-11-01"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-slate-900 focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold py-3 rounded-full flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                      <span>Submit Corporate RFP / Request Tour</span>
                    </button>
                    <p className="text-[10px] text-center text-slate-400 mt-2">
                      Ready Spaces. Reliable Support. • Guaranteed response within 15 minutes.
                    </p>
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
