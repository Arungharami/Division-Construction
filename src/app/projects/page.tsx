"use client";

import { useState } from "react";
import { 
  MapPin, 
  Calendar, 
  DollarSign, 
  Cpu, 
  ShieldCheck, 
  ArrowRight, 
  Check, 
  FileText, 
  FolderLock,
  Play,
  Camera
} from "lucide-react";
import Link from "next/link";

export default function Projects() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeTab, setActiveTab] = useState<"scope" | "ai" | "costs">("scope");
  const [filter, setFilter] = useState<"all" | "adu" | "remodel" | "commercial">("all");

  const projectsData = [
    {
      title: "Garage Retrofit and Conversion in Venice",
      category: "adu",
      location: "Venice, Los Angeles, CA",
      budget: "$165,000",
      timeline: "4 Months",
      desc: "This 350 sqft structure used to be a detached garage that got converted into a studio apartment with a complex system of underpins and hold downs for anchoring. The project features custom pine ceiling planks, an EV-powered skylight, new torch down roof, smooth stucco, full kitchen, tiled bathroom, and water-conserving plumbing fixtures. The project is fully compliant with Title 24 requirements. We were able to navigate our way through the Coastal Commission and LADBS to obtain all construction permits.",
      tags: ["Garage Conversion", "Title 24", "Coastal Commission", "Airbnb Ready"],
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-apartment-41619-large.mp4"
    },
    {
      title: "Junior ADU & Bathroom Remodel in Van Nuys",
      category: "adu",
      location: "Van Nuys, Los Angeles, CA",
      budget: "$85,000",
      timeline: "3 Weeks",
      desc: "Our team was invited to upgrade structural elements of the roof and foundation on this 400 sqft JADU, improve energy efficiency of the space, and bring all areas up to code. The project took only 3 weeks to complete from initial demo to certificate of occupancy. Second part of the project involved a complete reroof of a portion of a house and upgrades to MEP systems of the dwelling.",
      tags: ["Junior ADU", "Fast-Track", "MEP Upgrades", "Reroofing"],
      image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Complete Interior Remodel of a 1,100 sqft House",
      category: "remodel",
      location: "Reseda, Los Angeles, CA",
      budget: "$145,000",
      timeline: "3 Months",
      desc: "We were fortunate to win the bid on this project to upgrade the existing sewer system by eliminating a septic tank and connecting the house to the city sewer system, upgrading plumbing, HVAC, and electric systems to withstand loads from the main dwelling, future JADU and ADU, performing a complete seismic retrofit, and getting it rent-ready on the inside.",
      tags: ["Full Remodel", "Sewer Hookup", "Seismic Retrofit", "Rent-Ready"],
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "4,000 sqft Inglewood Flip Property",
      category: "remodel",
      location: "Inglewood, Los Angeles, CA",
      budget: "$320,000",
      timeline: "5 Months",
      desc: "Division collaborated with a team of investors to tackle this challenging project. Together we transformed this property from a rooming house to a beautiful dwelling suitable for a large family. Open concept dining space was accomplished by a series of complex structural alterations; plumbing, HVAC, and electrical systems were all upgraded to meet the demands of a large household; exterior and interior finishes from paint to stucco were also refreshed.",
      tags: ["Flip Property", "Open Concept", "Structural Alterations", "Refreshed Finishes"],
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-luxury-villa-with-a-swimming-pool-and-palm-trees-40409-large.mp4"
    },
    {
      title: "Malibu JADU",
      category: "adu",
      location: "Malibu, CA",
      budget: "$110,000",
      timeline: "2.5 Months",
      desc: "This Junior ADU project combined MEP and structural improvements, interior finish upgrades, and soundproofing work necessary to convert this unit into a comfortable tenant-friendly dwelling. Fully built-in appliances and floor-to-ceiling cabinets make the kitchen space feel seamless and modern. Carpeted floors add extra comfort and warmth to the living space.",
      tags: ["Malibu JADU", "Soundproofing", "Seamless Kitchen", "Modern Cabinetry"],
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Flexible Space Office",
      category: "commercial",
      location: "Los Angeles, CA",
      budget: "$95,000",
      timeline: "2 Months",
      desc: "This project was designed as a flexible office space that would promote productivity and not feel like a workspace. Vaulted ceilings, bi-folding door, skylights, and a large window let plenty of natural light in, making the unit appear more spacious and airy. European cabinets line up the wall allowing for ample storage space. From a building science perspective, efficient insulation, low-E glazing, and reflective roof shingles keep the space thermally balanced throughout the year.",
      tags: ["Creative Workspace", "Vaulted Ceilings", "Building Science", "Natural Lighting"],
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Commercial Projects",
      category: "commercial",
      location: "Los Angeles Metro, CA",
      budget: "Multimillion",
      timeline: "Varies",
      desc: "Our team has had an opportunity to work on some unique projects like apartment complexes, hotels, and office buildings located all around Los Angeles. We are experienced in construction of shoring, structural elements, MEPF systems, building envelopes, interior finishes, ADA requirements, and building commissioning.",
      tags: ["Apartment Complexes", "Hotels", "Shoring & MEPF", "ADA Compliance"],
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-builder-working-at-a-construction-site-39832-large.mp4"
    },
    {
      title: "Custom Fencing Solutions",
      category: "commercial",
      location: "Los Angeles, CA",
      budget: "$25,000",
      timeline: "2 Weeks",
      desc: "We provide custom fencing solutions to homeowners. Fence is an element that adds to curb appeal and can boost the overall home value. In one of our projects, we upgraded a fence stopping 4 feet short of the property line, creating extra storage space in the back of the lot and pushing its boundaries out. We opted for a simpler yet tasteful look and went with a painted sheet metal fence.",
      tags: ["Custom Fencing", "Landscaping Upgrade", "Property Expansion", "Sheet Metal"],
      image: "https://images.unsplash.com/photo-1558904541-efa8c1a68f6f?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const filteredProjects = filter === "all" 
    ? projectsData 
    : projectsData.filter((p) => p.category === filter);

  const costItems = [
    { name: "Project Management & Site Supervision", value: "$28,500" },
    { name: "Demolition & Hauling (Complete Gut)", value: "$18,200" },
    { name: "Grading, Excavation & Concrete Foundations", value: "$42,400" },
    { name: "Structural Framing & Lumber Pack", value: "$76,800" },
    { name: "Plumbing Upgrades (Copper & PEX Piping)", value: "$26,500" },
    { name: "Electrical (200A Panel & Architectural Wiring)", value: "$24,000" },
    { name: "HVAC Zoned Mini-Split Install", value: "$19,500" },
    { name: "Composition Shingle & Flat-roofing Waterproofing", value: "$16,800" },
    { name: "Insulation & Level-4 Smooth Drywall", value: "$21,400" },
    { name: "Exterior Finishes (Smooth Stucco & Siding)", value: "$24,800" },
    { name: "Kitchen Cabinetry, Stone & Countertops", value: "$32,500" },
    { name: "Custom Tiling & Shower Glass Enclosures", value: "$18,500" },
    { name: "Interior/Exterior Painting & Finish Work", value: "$22,400" },
    { name: "Site Clearance, Final Sitework & Cleaning", value: "$11,200" },
    { name: "Exclusions (City Permit Fees & Engineer Stamps)", value: "EXCLUDED" }
  ];

  const scopeCategories = [
    "Project Management", "Demolition", "Concrete", "Framing", 
    "Plumbing", "Electrical", "HVAC", "Roofing", "Drywall", 
    "Insulation", "Exterior Finishes", "Kitchen Cabinets & Stone", 
    "Tile", "Paint", "Finish Work", "Cleaning"
  ];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <div className="blueprint-grid min-h-screen py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-at-t from-[#d4af37]/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold">Case Study Portfolio</span>
        <h1 className="font-outfit text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
          Featured Projects
        </h1>
        <div className="w-16 h-1 bg-[#d4af37] my-2"></div>
        <p className="text-sm text-gray-400">
          Explore real building cases, structural parameters, and AI proposal organizations.
        </p>
      </div>

      {/* CASE STUDY SECTION: 3229 LA CLEDE AVE */}
      <div className="bg-[#111219]/60 border border-[#d4af37]/20 rounded-lg p-6 sm:p-10 mb-16">
        
        {/* Title & Metadata Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border-b border-gray-800 pb-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] uppercase tracking-wider mb-2">
              <MapPin className="w-4 h-4" /> Silver Lake, Los Angeles, CA
            </div>
            <h2 className="font-outfit text-3xl font-extrabold text-white uppercase">
              3229 La Clede Ave Addition & Remodel
            </h2>
            <p className="text-sm text-gray-400 mt-2 max-w-xl">
              Addition of a master suite and complete interior/exterior gut remodel of a residential property.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 font-mono">
            <div className="bg-[#090a0f] border border-gray-800 p-4 rounded text-center min-w-[120px]">
              <span className="text-[10px] text-gray-500 block uppercase">Project Budget</span>
              <strong className="text-xl text-[#d4af37] font-bold">$404,391</strong>
            </div>
            <div className="bg-[#090a0f] border border-gray-800 p-4 rounded text-center min-w-[120px]">
              <span className="text-[10px] text-gray-500 block uppercase">Timeline</span>
              <strong className="text-lg text-white font-bold">5.5 Months</strong>
            </div>
          </div>
        </div>

        {/* Interactive Before/After Wireframe Slider */}
        <div className="mb-12">
          <h3 className="font-outfit text-sm font-bold text-white uppercase tracking-wider mb-4 text-center">
            Interactive Structure Slider (Before / After Render)
          </h3>
          
          <div className="relative h-96 w-full bg-[#0a0b10] border border-gray-800 overflow-hidden select-none rounded">
            
            {/* BEFORE IMAGE (Wireframe Blueprint) */}
            <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-[#090a0f]">
              <svg className="w-full h-full text-[#d4af37]/20" viewBox="0 0 200 100" fill="none" stroke="currentColor" strokeWidth="0.8">
                <rect width="100%" height="100%" fill="none" />
                <path d="M 20 80 L 100 80 L 100 45 L 20 45 Z" strokeDasharray="2 2" />
                <path d="M 60 45 L 100 25 L 140 45 Z" strokeDasharray="2 2" />
                <line x1="20" y1="45" x2="60" y2="25" strokeDasharray="2 2" />
                <line x1="100" y1="45" x2="60" y2="25" strokeDasharray="2 2" />
                <text x="30" y="65" fill="#d4af37" fontSize="10" fontFamily="monospace" className="opacity-80 font-bold">BEFORE (ORIGINAL SHELL)</text>
              </svg>
            </div>

            {/* AFTER IMAGE (Finished 3D Vector Render) - Clipped by Slider */}
            <div 
              className="absolute inset-y-0 left-0 right-0 bg-[#111219] overflow-hidden flex items-center justify-center border-r border-[#d4af37]"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-[#111219]/90" style={{ width: '100%', minWidth: '100%' }}>
                <svg className="w-full h-full text-white" viewBox="0 0 200 100" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M 20 80 L 100 80 L 100 45 L 20 45 Z" fill="#111219" />
                  {/* Detailed structural lines */}
                  <path d="M 100 80 L 180 80 L 180 35 L 100 35 Z" fill="#d4af37/10" stroke="#d4af37" strokeWidth="1.5" />
                  <path d="M 60 45 L 100 25 L 140 45 Z" />
                  <path d="M 140 35 L 180 15 L 180 35 Z" stroke="#d4af37" strokeWidth="1.5" />
                  <line x1="20" y1="45" x2="60" y2="25" />
                  <line x1="100" y1="45" x2="60" y2="25" />
                  {/* Windows / Finishes */}
                  <rect x="35" y="55" width="12" height="15" stroke="gray" />
                  <rect x="120" y="45" width="16" height="20" stroke="#d4af37" />
                  <rect x="148" y="45" width="16" height="20" stroke="#d4af37" />
                  <text x="110" y="72" fill="#fff" fontSize="8" fontFamily="monospace" className="opacity-90 font-bold">NEW MASTER SUITE ADDITION</text>
                </svg>
              </div>
            </div>

            {/* Labels overlay */}
            <div className="absolute top-4 left-4 bg-black/60 px-2 py-1 text-[9px] text-gray-400 font-mono">
              Drag Slider below to inspect transition
            </div>

            {/* Visual Indicator of Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#d4af37] border-2 border-white flex items-center justify-center shadow-lg pointer-events-none">
                <span className="text-[10px] font-bold text-black">&larr;&rarr;</span>
              </div>
            </div>

          </div>

          {/* Range Slider Control */}
          <div className="mt-4 max-w-md mx-auto">
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={sliderPosition} 
              onChange={handleSliderChange}
              className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#d4af37]"
            />
            <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-1">
              <span>Original Blueprint Structure</span>
              <span>Finished Luxury Remodel (100%)</span>
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center border-b border-gray-800 mb-8">
          {([
            { key: "scope", label: "Scope of Work" },
            { key: "costs", label: "Cost Breakdown" },
            { key: "ai", label: "Lead-AI.us Integration" }
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 text-xs uppercase tracking-wider font-bold border-b-2 transition duration-200 ${
                activeTab === tab.key 
                  ? "border-[#d4af37] text-[#d4af37]" 
                  : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Scope Categories */}
        {activeTab === "scope" && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            {scopeCategories.map((cat, idx) => (
              <div key={idx} className="bg-[#090a0f] p-4 border border-gray-800 rounded flex gap-2.5 items-start">
                <div className="w-5 h-5 rounded-full bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-[#d4af37]" />
                </div>
                <div>
                  <strong className="text-white text-xs block uppercase leading-tight">{cat}</strong>
                  <span className="text-[9px] text-gray-500 block mt-0.5">Completed & QA Certified</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Itemized Cost Breakdown */}
        {activeTab === "costs" && (
          <div className="max-w-3xl mx-auto flex flex-col gap-2 font-mono text-xs">
            <div className="flex justify-between border-b border-gray-800 pb-2 text-[10px] text-gray-500 uppercase">
              <span>Scope Description Code</span>
              <span>Allocated Valuation</span>
            </div>
            
            {costItems.map((item, idx) => (
              <div key={idx} className="flex justify-between py-1.5 border-b border-gray-800/40 text-gray-300">
                <span className="text-left max-w-lg">{item.name}</span>
                <span className={`font-semibold ${item.value === 'EXCLUDED' ? 'text-red-400 font-bold' : 'text-white'}`}>
                  {item.value}
                </span>
              </div>
            ))}

            <div className="flex justify-between py-4 border-t border-gray-800 text-sm font-bold text-white mt-2">
              <span className="uppercase">Proposal Sum (Signed Valuation)</span>
              <span className="text-[#d4af37] font-mono text-base">$404,391</span>
            </div>
          </div>
        )}

        {/* Tab 3: Lead-AI Value */}
        {activeTab === "ai" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="flex flex-col gap-4">
              <div className="inline-flex self-start items-center gap-1 bg-[#d4af37]/10 border border-[#d4af37]/30 px-2 py-0.5 rounded text-[10px] text-[#d4af37] font-bold">
                <Cpu className="w-3.5 h-3.5" />
                AUTOMATION SUMMARY
              </div>
              <h4 className="font-outfit text-lg font-bold text-white uppercase">
                How Lead.AI Guided This Build
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                When raw engineering sketches for the La Clede Addition were finalized, the client was worried about coordination details. We fed the proposal sheets into Lead-AI.us. 
              </p>
              
              <ul className="text-xs text-gray-400 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-[#d4af37] rounded-full mt-1.5"></span>
                  <span><strong>AI Proposal Summary:</strong> Consolidated 25 pages of subcontractor descriptions into an easy client dashboard view.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-[#d4af37] rounded-full mt-1.5"></span>
                  <span><strong>Automatic Email Follow-Ups:</strong> Emailed material allowances automatically, scheduling design center visits.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-[#d4af37] rounded-full mt-1.5"></span>
                  <span><strong>Dashboard Status Sync:</strong> Maintained live inspection stages so the owner knew when concrete, framing, and drywall checks occurred.</span>
                </li>
              </ul>
            </div>

            {/* AI Sandbox visualization preview */}
            <div className="bg-[#090a0f] p-6 border border-gray-800 rounded flex flex-col gap-3 font-mono text-xs">
              <span className="text-gray-500">{"// Lead-AI.us Admin Log"}</span>
              
              <div className="bg-[#111219] p-3 border border-gray-800/80 rounded space-y-2">
                <div className="flex justify-between text-[10px]">
                  <span className="text-gray-400">LEAD ID: dc-3229-laclede</span>
                  <span className="text-emerald-400">CONVERTED</span>
                </div>
                <div className="border-t border-gray-800 my-1"></div>
                <div className="text-[11px] text-gray-300 font-sans">
                  <strong>AI Client Summary:</strong> Complete gut remodel + rear master suite addition in LA. Ready plans.
                </div>
                <div className="flex justify-between text-[10px] text-gray-500 font-sans">
                  <span>Score: 96/100</span>
                  <span>Urgency: HIGH</span>
                </div>
              </div>

              <div className="bg-[#111219] p-3 border border-gray-800/80 rounded">
                <span className="text-[10px] text-gray-400 block mb-1 font-bold">SUGGESTED NEXT ACTION:</span>
                <span className="text-xs text-gray-300 font-sans">Prepare site layout checks for structural concrete truck delivery on Tuesday.</span>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* OTHER PORTFOLIO PROJECTS */}
      <div className="mb-20 border-t border-gray-800/80 pt-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-bold font-mono">Completed Builds</span>
          <h2 className="font-outfit text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight mt-1">
            Our Portfolio Projects
          </h2>
          <div className="w-12 h-0.5 bg-[#d4af37] mx-auto my-3"></div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Browse through some of our completed ADU conversions, interior remodels, and commercial services in Los Angeles.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 font-mono text-[10px]">
          {([
            { key: "all", label: "All Projects" },
            { key: "adu", label: "ADUs & Conversions" },
            { key: "remodel", label: "Interior Remodels" },
            { key: "commercial", label: "Commercial & Other" }
          ] as const).map((btn) => (
            <button
              key={btn.key}
              onClick={() => setFilter(btn.key)}
              className={`px-4 py-2 uppercase font-extrabold tracking-wider border transition duration-200 rounded-sm cursor-pointer ${
                filter === btn.key 
                  ? "bg-[#d4af37] border-[#d4af37] text-[#090a0f]" 
                  : "border-gray-800 text-gray-400 hover:border-[#d4af37]/40 hover:text-white"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Grid of Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <div 
              key={idx}
              className="glass-panel p-4 flex flex-col gap-4 rounded hover:border-[#d4af37]/40 transition duration-300 group relative overflow-hidden bg-[#111219]/60 border border-gray-800/80"
            >
              {/* Media Container */}
              <div className="relative aspect-video bg-zinc-950 border border-gray-800/80 overflow-hidden flex items-center justify-center rounded-sm">
                {project.video ? (
                  <video 
                    src={project.video}
                    poster={project.image}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    loop
                    muted
                    playsInline
                    autoPlay
                  />
                ) : (
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    loading="lazy"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] to-transparent opacity-60"></div>
                
                {/* Media Icon Badge */}
                <div className="absolute top-3 right-3 bg-black/60 text-white/90 p-1.5 rounded-full backdrop-blur-md border border-white/10 opacity-80">
                  {project.video ? <Play className="w-3 h-3 fill-current" /> : <Camera className="w-3 h-3" />}
                </div>

                <span className="absolute top-3 left-3 bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 text-[8px] font-mono px-2 py-0.5 uppercase tracking-wider rounded-sm">
                  {project.category}
                </span>
              </div>

              {/* Title & Metadata */}
              <div className="flex flex-col gap-2 text-left flex-grow">
                <div className="flex items-center gap-1 text-[9px] font-mono text-gray-500 uppercase">
                  <MapPin className="w-3 h-3 text-[#d4af37]" /> {project.location}
                </div>
                
                <h4 className="font-outfit text-sm font-bold text-white uppercase tracking-wider group-hover:text-[#d4af37] transition duration-200">
                  {project.title}
                </h4>
                
                <p className="text-[10px] text-gray-400 leading-relaxed line-clamp-4 flex-grow">
                  {project.desc}
                </p>

                {/* Details strip */}
                <div className="flex justify-between border-t border-gray-800/60 pt-3 mt-1 font-mono text-[9px] text-gray-400">
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-[#d4af37]/80" /> Budget: <strong className="text-white">{project.budget}</strong>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#d4af37]/80" /> Duration: <strong className="text-white">{project.timeline}</strong>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-1 mt-2">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="bg-white/[0.03] border border-white/[0.06] text-[8px] text-gray-500 font-mono px-1.5 py-0.5 uppercase tracking-wide rounded-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA bottom */}
      <div className="text-center">
        <h3 className="font-outfit text-lg font-bold text-white uppercase tracking-wider mb-2">
          Want a Similar Detailed Proposal For Your Project?
        </h3>
        <p className="text-xs text-gray-400 max-w-md mx-auto mb-6">
          Upload your architectural design files or explain your project scope to get an automated AI proposal summary.
        </p>
        <Link 
          href="/intake" 
          className="px-6 py-3 bg-[#d4af37] text-[#090a0f] text-xs font-bold uppercase tracking-wider transition-all duration-300 border border-[#d4af37] hover:bg-white hover:text-[#090a0f]"
        >
          Upload Plans & Get Estimate
        </Link>
      </div>

    </div>
  );
}
