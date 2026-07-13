"use client";

import { useState, ElementType } from "react";
import { 
  Home, 
  Layers, 
  Layout, 
  Wrench, 
  Scaling, 
  Activity, 
  Droplet, 
  Zap, 
  Wind, 
  Umbrella, 
  Paintbrush, 
  Sparkles, 
  Briefcase, 
  TrendingUp, 
  FileCheck2,
  ChevronRight,
  UtensilsCrossed,
  Bath,
  Hammer
} from "lucide-react";
import Link from "next/link";

interface ServiceItem {
  id: string;
  name: string;
  category: "build" | "systems" | "coordination";
  description: string;
  bestCustomer: string;
  icon: ElementType;
}

export default function Services() {
  const [filter, setFilter] = useState<"all" | "build" | "systems" | "coordination">("all");

  const services: ServiceItem[] = [
    {
      id: "full-house",
      name: "Full House Remodeling",
      category: "build",
      description: "Complete architectural overhaul, space optimization, flooring, window replacements, and premium custom installations.",
      bestCustomer: "Homeowners looking to completely modernize or restore older properties.",
      icon: Home
    },
    {
      id: "home-additions",
      name: "Home Additions",
      category: "build",
      description: "Structural extensions including new bedrooms, second-story additions, or expanding footprints to maximize living square footage.",
      bestCustomer: "Growing families needing more living space without relocating.",
      icon: Scaling
    },
    {
      id: "adu-jadu",
      name: "ADU / JADU Construction",
      category: "build",
      description: "Ground-up detached accessory dwelling units or garage conversion junior ADUs, complete with independent utilities.",
      bestCustomer: "Investors seeking rental income or homeowners wanting guest houses.",
      icon: Layers
    },
    {
      id: "kitchen-remodel",
      name: "Kitchen Remodeling",
      category: "build",
      description: "High-end luxury kitchen renovations including custom millwork cabinets, quartz stone worktops, plumbing relocation, and premium islands.",
      bestCustomer: "Homeowners wanting premium culinary spaces and high-value design.",
      icon: UtensilsCrossed
    },
    {
      id: "bathroom-remodel",
      name: "Bathroom Remodeling",
      category: "build",
      description: "Spa-like bathroom conversions, custom tile shower enclosures, walk-in curbless showers, custom glass doors, and ambient lighting.",
      bestCustomer: "Clients looking to upgrade old baths into high-end retreats.",
      icon: Bath
    },
    {
      id: "structural-retrofit",
      name: "Structural Retrofit",
      category: "build",
      description: "Seismic foundation reinforcement, steel beam installation to open load-bearing walls, joist repairs, and concrete repairs.",
      bestCustomer: "Owners of older buildings requiring seismic safety or open-concept living.",
      icon: Activity
    },
    {
      id: "framing",
      name: "Framing",
      category: "build",
      description: "Precision wood and light-gauge steel structural framing. Subflooring, roof rafters, load paths, and deck framing per structural stamp specs.",
      bestCustomer: "Owner-builders or general contractors looking for reliable framing crew.",
      icon: Hammer
    },
    {
      id: "plumbing-coord",
      name: "Plumbing Coordination",
      category: "systems",
      description: "Complete copper/PEX repiping, drain line installs, sewer connections, tankless water heater setups, and luxury fixture coordination.",
      bestCustomer: "Projects requiring comprehensive utilities overhaul during deep remodels.",
      icon: Droplet
    },
    {
      id: "electrical-coord",
      name: "Electrical Coordination",
      category: "systems",
      description: "200A service panel upgrades, smart lighting setups, custom wiring layouts, EV charger connections, and recessed lights per plan code.",
      bestCustomer: "Older Los Angeles homes needing modern power capacities.",
      icon: Zap
    },
    {
      id: "hvac-coord",
      name: "HVAC Coordination",
      category: "systems",
      description: "Energy-efficient central air, multi-zone mini-split installations, heat pumps, smart Nest/Ecobee thermostats, and customized duct routing.",
      bestCustomer: "Clients demanding zoned cooling/heating comfort and high Title-24 efficiency.",
      icon: Wind
    },
    {
      id: "roofing",
      name: "Roofing",
      category: "build",
      description: "Composition shingle, Spanish tile, or flat cool-roof coating installations. Waterproof membrane systems for new home additions.",
      bestCustomer: "Homeowners updating worn roofs or protecting new structural footprints.",
      icon: Umbrella
    },
    {
      id: "drywall-finish",
      name: "Drywall & Finish Work",
      category: "build",
      description: "Hanging drywall sheets, insulating cavities, tape-and-bedding, and level-4/5 ultra-smooth coating finishes ready for paint.",
      bestCustomer: "Clients desiring flat, seamless wall finishes under high-end lighting.",
      icon: Paintbrush
    },
    {
      id: "exterior-finishes",
      name: "Exterior Finishes",
      category: "build",
      description: "Premium smooth stucco, siding panels, decorative wood paneling, trim work, custom railings, and facade modifications.",
      bestCustomer: "Renovations aiming to maximize curb appeal and weather protection.",
      icon: Sparkles
    },
    {
      id: "project-management",
      name: "Project Management",
      category: "coordination",
      description: "Dedicated construction management, materials logs, calendar matching, subcontractor controls, and clear milestone progress tracking.",
      bestCustomer: "Homeowners or busy investors desiring turn-key oversight and peace of mind.",
      icon: Briefcase
    },
    {
      id: "investor-flip",
      name: "Investor / Fix-and-Flip Projects",
      category: "coordination",
      description: "Rapid timeline renovations optimized for market resell. Core framing, plumbing, drywall, kitchen cabinets, and paint code specs.",
      bestCustomer: "Real estate flippers and developers looking for high velocity and compliance.",
      icon: TrendingUp
    },
    {
      id: "permit-design-coord",
      name: "Permit & Design Coordination",
      category: "coordination",
      description: "Filing paperwork with LA Building & Safety, managing plan check comments, structural calc stamp matching, and site corrections management.",
      bestCustomer: "Clients starting from raw ideas who need permits secured quickly.",
      icon: FileCheck2
    }
  ];

  const filteredServices = filter === "all" 
    ? services 
    : services.filter(s => s.category === filter);

  return (
    <div className="blueprint-grid min-h-screen py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-at-t from-[#d4af37]/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold">Capabilities Catalog</span>
        <h1 className="font-outfit text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
          Services We Coordinate & Build
        </h1>
        <div className="w-16 h-1 bg-[#d4af37] my-2"></div>
        <p className="text-sm text-gray-400">
          From custom architectural framing to complete utility systems integration and permit sign-off.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-2 mb-12 flex-wrap">
        {([
          { key: "all", label: "All Services" },
          { key: "build", label: "Structural & Finishes" },
          { key: "systems", label: "MEP Systems & Utilities" },
          { key: "coordination", label: "Coordination & Management" }
        ] as const).map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-bold border transition-all duration-300 ${
              filter === tab.key 
                ? "bg-[#d4af37] border-[#d4af37] text-[#090a0f] shadow-lg" 
                : "bg-[#111219]/80 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {filteredServices.map((service) => {
          const Icon = service.icon;
          return (
            <div 
              key={service.id} 
              className="glass-panel p-6 rounded flex flex-col justify-between glass-panel-hover group relative overflow-hidden"
            >
              <div>
                <div className="w-10 h-10 border border-[#d4af37]/30 flex items-center justify-center bg-[#111219] mb-4">
                  <Icon className="w-5 h-5 text-[#d4af37]" />
                </div>
                
                <h3 className="font-outfit text-sm font-bold text-white uppercase tracking-wider mb-2">
                  {service.name}
                </h3>
                
                <p className="text-[11px] text-gray-400 leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              <div className="border-t border-gray-800/80 pt-4 mt-2">
                <span className="text-[9px] uppercase tracking-wider text-gray-500 font-bold block">Best For:</span>
                <span className="text-[10px] text-gray-300 leading-normal block mt-0.5">
                  {service.bestCustomer}
                </span>
                
                <Link 
                  href={`/intake?projectType=${encodeURIComponent(service.name)}`}
                  className="mt-4 w-full py-2 bg-transparent hover:bg-[#d4af37] border border-[#d4af37]/30 hover:border-[#d4af37] text-white hover:text-[#090a0f] text-[10px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1"
                >
                  Start This Project <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              
              {/* Subtle top indicator bar */}
              <span className="absolute top-0 inset-x-0 h-[2px] bg-[#d4af37]/20 group-hover:bg-[#d4af37] transition duration-300"></span>
            </div>
          );
        })}
      </div>

      {/* Exclusions & Scope Transparency Note */}
      <div className="bg-[#111219]/60 border border-[#d4af37]/20 p-8 rounded-lg">
        <h4 className="font-outfit text-base font-bold text-white uppercase tracking-wider mb-3">
          Scope Clarification & Lead-AI.us Integration
        </h4>
        <p className="text-xs text-gray-400 leading-relaxed">
          At Division Construction, we believe in 100% upfront transparency. Every project proposal is parsed through the **Lead.AI Proposal Summary** engine to show you a clean scope-of-work dashboard. We explicitly highlight all included structural steps (concrete, framing, finishes) alongside any exclusions (e.g. city plan check fees, architectural stamp taxes).
        </p>
        <div className="mt-4">
          <Link 
            href="/automation-demo" 
            className="text-xs text-[#d4af37] hover:underline font-bold"
          >
            Learn more about Proposal Summaries &rarr;
          </Link>
        </div>
      </div>

    </div>
  );
}
