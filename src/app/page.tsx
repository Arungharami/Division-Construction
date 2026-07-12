"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Hammer, 
  Cpu, 
  Layers, 
  ChevronRight, 
  UploadCloud, 
  MapPin, 
  ShieldCheck, 
  TrendingUp,
  Clock, 
  Phone,
  FileText,
  Workflow,
  Play,
  Camera
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-cycle timeline for interactive process timeline
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const timelineSteps = [
    {
      title: "1. Intake & AI Profile",
      desc: "Submit your details or upload PDF drawings. Lead.AI categorizes requirements, estimates complexity, and scores the lead.",
      details: "Takes 2 minutes. Instantly drafts follow-ups."
    },
    {
      title: "2. Site Visit & Design Review",
      desc: "Our project manager meets you on-site in Los Angeles. We cross-verify plans, site access, plumbing, and framing requirements.",
      details: "Detailed review of structural & MEP limitations."
    },
    {
      title: "3. Scope-of-Work Breakdown",
      desc: "We generate a categorized, transparent proposal detailing concrete, framing, HVAC, exclusions, and milestone valuations.",
      details: "AI parses documents into clear client-friendly items."
    },
    {
      title: "4. Execution & QA/QC",
      desc: "Construction kicks off with daily updates. We conduct rigorous inspections (concrete, framing, MEP) for a clean sign-off.",
      details: "Real-time updates via Lead-AI portal."
    }
  ];

  return (
    <div className="blueprint-grid min-h-screen">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-at-t from-[#d4af37]/5 via-transparent to-transparent pointer-events-none"></div>

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-24 md:pt-32 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="flex flex-col items-center justify-center gap-12 text-center max-w-4xl mx-auto">
          
          {/* Centered Text */}
          <div className="flex flex-col items-center gap-6 text-center">
            
            {/* Lead AI Automation Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-[#d4af37]/10 border border-[#d4af37]/30 text-[10px] font-bold uppercase tracking-widest text-[#d4af37] rounded-sm"
            >
              <Cpu className="w-3.5 h-3.5 animate-pulse text-[#d4af37]" />
              Lead-AI.us Automated Workflow
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.2] uppercase text-center"
            >
              Build Smarter.<br />
              Remodel Better.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d4af37] to-gray-400">
                Manage Every Project With Confidence.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-2xl text-center"
            >
              Division Construction helps homeowners, investors, and developers plan, permit, remodel, and build high-quality construction projects across Los Angeles with professional project management and AI-powered communication support.
            </motion.p>

            {/* Buttons Group */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap justify-center gap-4 mt-2"
            >
              <Link
                href="/intake"
                className="px-6 py-3.5 bg-[#d4af37] hover:bg-white text-[#090a0f] font-bold text-xs uppercase tracking-wider transition-all duration-300 border border-[#d4af37]"
              >
                Request Consultation
              </Link>
              <Link
                href="/intake"
                className="px-6 py-3.5 bg-[#111219]/80 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 border border-gray-700 flex items-center gap-2"
              >
                <UploadCloud className="w-4 h-4 text-[#d4af37]" />
                Upload Plans
              </Link>
              <Link
                href="/services"
                className="px-6 py-3.5 hover:text-[#d4af37] text-gray-300 font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5"
              >
                View Services <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* AI demo button sub */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-2 text-center"
            >
              <Link 
                href="/automation-demo" 
                className="inline-flex items-center gap-2 text-xs text-[#d4af37] hover:text-white transition duration-200"
              >
                <Workflow className="w-3.5 h-3.5 animate-spin" />
                <span>Try the <strong>Lead.AI Proposal Analyzer Sandbox Demo</strong> &rarr;</span>
              </Link>
            </motion.div>

          </div>

          {/* 3D Wireframe Visual Column */}
          <div className="relative flex items-center justify-center min-h-[360px] w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative w-full max-w-[360px] aspect-square flex items-center justify-center"
            >
              {/* Rotating Blueprint Wireframe */}
              <div className="absolute inset-0 border border-[#d4af37]/20 rounded-full animate-[spin_40s_linear_infinite] pointer-events-none">
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent"></div>
                <div className="absolute left-1/2 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-[#d4af37]/30 to-transparent"></div>
              </div>

              {/* Inner 3D Box Mock */}
              <div className="w-56 h-56 border border-[#d4af37]/30 relative rounded-lg flex items-center justify-center bg-[#111219]/60 glass-panel shadow-2xl">
                
                {/* 3D Lines Sketch of House Structure */}
                <svg className="w-40 h-40 text-[#d4af37]/80 opacity-70" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
                  {/* Isometric Ground Grid */}
                  <path d="M 50 90 L 90 70 L 50 50 L 10 70 Z" strokeDasharray="3 3" />
                  <path d="M 50 70 L 90 50 L 50 30 L 10 50 Z" strokeDasharray="3 3" />
                  
                  {/* Walls */}
                  <line x1="10" y1="70" x2="10" y2="40" />
                  <line x1="50" y1="90" x2="50" y2="60" />
                  <line x1="90" y1="70" x2="90" y2="40" />

                  <line x1="10" y1="40" x2="50" y2="60" />
                  <line x1="50" y1="60" x2="90" y2="40" />

                  {/* Roof Structure */}
                  <line x1="10" y1="40" x2="50" y2="15" strokeWidth="1.5" />
                  <line x1="90" y1="40" x2="50" y2="15" strokeWidth="1.5" />
                  <line x1="50" y1="60" x2="50" y2="15" strokeWidth="1.5" />
                  
                  {/* Rafter Lines */}
                  <line x1="30" y1="27.5" x2="30" y2="47.5" strokeDasharray="2 2" />
                  <line x1="70" y1="27.5" x2="70" y2="47.5" strokeDasharray="2 2" />
                </svg>

                {/* Glassmorphic Stats floating overlays */}
                <div className="absolute -top-6 -right-6 px-3 py-2 bg-[#111219]/80 border border-[#d4af37]/40 text-[10px] text-gray-300 font-mono flex items-center gap-1.5 backdrop-blur-md rounded">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Licensed: 1093678</span>
                </div>

                <div className="absolute -bottom-6 -left-6 px-4 py-3 bg-[#111219]/90 border border-gray-700 text-left font-sans flex flex-col gap-1 backdrop-blur-md rounded shadow-xl">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">LA Clede Project</span>
                  <span className="text-xs font-bold text-white">$404,391 Value</span>
                  <div className="flex gap-1 items-center mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span className="text-[9px] text-[#d4af37] font-semibold uppercase tracking-wider">AI Synced Lead</span>
                  </div>
                </div>

                {/* Floating Dimension line indicators */}
                <div className="absolute top-1/2 left-2 text-[9px] font-mono text-gray-500 origin-center -rotate-45">
                  12.5m span
                </div>
                <div className="absolute bottom-6 right-2 text-[9px] font-mono text-gray-500 origin-center rotate-12">
                  45° Pitch
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </section>

      {/* TRUST BAR / SPECS */}
      <section className="bg-[#111219]/80 border-y border-[#d4af37]/10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 items-center text-center">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#d4af37] font-semibold mb-1">State License</span>
            <strong className="text-lg text-white font-mono font-bold">1093678 (Class B)</strong>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#d4af37] font-semibold mb-1">Service Area</span>
            <strong className="text-lg text-white font-bold">Los Angeles County</strong>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#d4af37] font-semibold mb-1">Automation Partner</span>
            <strong className="text-lg text-white font-bold flex items-center justify-center gap-1">
              Lead-AI.us
            </strong>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#d4af37] font-semibold mb-1">Direct Line</span>
            <strong className="text-lg text-[#d4af37] font-mono font-bold hover:underline">
              <a href="tel:3236409149">(323) 640-9149</a>
            </strong>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold">Execution Capabilities</span>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight">
            High-End Construction & Project Management
          </h2>
          <div className="w-16 h-1 bg-[#d4af37] my-2"></div>
          <p className="text-sm text-gray-400">
            We provide full-service general contracting, specialized framing, mechanical systems design, and ADU coordination with premium materials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Additions */}
          <div className="glass-panel p-8 glass-panel-hover flex flex-col gap-4 relative group">
            <div className="w-12 h-12 border border-[#d4af37]/30 flex items-center justify-center bg-[#111219]">
              <Layers className="w-6 h-6 text-[#d4af37]" />
            </div>
            <h3 className="font-outfit text-lg font-bold text-white uppercase tracking-wide">Home Additions & ADUs</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Expand your living space with master suite additions, 2-story extensions, detached ADUs, and guest suites. We handle grading, concrete, framing, and permits.
            </p>
            <ul className="text-xs text-gray-400 space-y-1.5 mt-2">
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-[#d4af37]"></span> Complete Framing & Concrete
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-[#d4af37]"></span> Architectural Integration
              </li>
            </ul>
            <Link href="/services" className="text-xs font-bold text-[#d4af37] uppercase tracking-wider mt-4 flex items-center gap-1 hover:text-white transition duration-200">
              Explore Services <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 2: Full House Remodel */}
          <div className="glass-panel p-8 glass-panel-hover flex flex-col gap-4 relative group">
            <div className="w-12 h-12 border border-[#d4af37]/30 flex items-center justify-center bg-[#111219]">
              <Hammer className="w-6 h-6 text-[#d4af37]" />
            </div>
            <h3 className="font-outfit text-lg font-bold text-white uppercase tracking-wide">Full House Renovation</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Premium interior and exterior remodeling. Level-4 smooth drywall, engineered hardwoods, custom cabinets, stone quartz worktops, and structural retrofitting.
            </p>
            <ul className="text-xs text-gray-400 space-y-1.5 mt-2">
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-[#d4af37]"></span> Luxury Kitchens & Baths
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-[#d4af37]"></span> Plumbing & HVAC Coordination
              </li>
            </ul>
            <Link href="/services" className="text-xs font-bold text-[#d4af37] uppercase tracking-wider mt-4 flex items-center gap-1 hover:text-white transition duration-200">
              Explore Services <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 3: Project Management */}
          <div className="glass-panel p-8 glass-panel-hover flex flex-col gap-4 relative group">
            <div className="w-12 h-12 border border-[#d4af37]/30 flex items-center justify-center bg-[#111219]">
              <Cpu className="w-6 h-6 text-[#d4af37]" />
            </div>
            <h3 className="font-outfit text-lg font-bold text-white uppercase tracking-wide">AI-Powered Management</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              We sync with Lead-AI.us to translate complex proposals, organize scopes (electrical, roofing, sitework), score urgency, and draft client follow-ups.
            </p>
            <ul className="text-xs text-gray-400 space-y-1.5 mt-2">
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-[#d4af37]"></span> Real-time Milestone Updates
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-[#d4af37]"></span> Fully Transparent Exclusions
              </li>
            </ul>
            <Link href="/automation-demo" className="text-xs font-bold text-[#d4af37] uppercase tracking-wider mt-4 flex items-center gap-1 hover:text-white transition duration-200">
              Try Automation Demo <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>

      {/* AI-POWERED PROJECT INTAKE TEASER */}
      <section className="py-16 bg-[#111219]/60 border-y border-[#d4af37]/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-semibold">Lead-AI.us System</span>
            <h2 className="font-outfit text-3xl font-extrabold text-white mt-2 uppercase">
              Start Your Project With AI-Powered Intake
            </h2>
            <p className="text-sm text-gray-300 mt-4 leading-relaxed">
              Forget waiting days for basic answers. Paste your project specifications, upload architectural files, and our smart intake system will score your project, classify building scopes, and schedule your site review instantly.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                  <span className="text-xs text-[#d4af37] font-bold">1</span>
                </div>
                <span className="text-xs text-gray-300 font-semibold">Instant Lead Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                  <span className="text-xs text-[#d4af37] font-bold">2</span>
                </div>
                <span className="text-xs text-gray-300 font-semibold">Automatic Scope Mapping</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                  <span className="text-xs text-[#d4af37] font-bold">3</span>
                </div>
                <span className="text-xs text-gray-300 font-semibold">Auto-Generated Scoring</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                  <span className="text-xs text-[#d4af37] font-bold">4</span>
                </div>
                <span className="text-xs text-gray-300 font-semibold">Follow-Up Automation</span>
              </div>
            </div>

            <div className="mt-8">
              <Link 
                href="/intake"
                className="px-6 py-3 bg-[#d4af37] hover:bg-white text-[#090a0f] font-bold text-xs uppercase tracking-wider transition-all duration-300 border border-[#d4af37]"
              >
                Go to AI Project Intake Form &rarr;
              </Link>
            </div>
          </div>

          {/* Visualization Layer */}
          <div className="glass-panel p-6 rounded-lg relative overflow-hidden flex flex-col gap-4 border border-[#d4af37]/20 bg-[#090a0f]/80">
            <div className="flex justify-between items-center border-b border-gray-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                <span className="text-xs font-mono text-gray-400 ml-2">intake-pipeline-score.json</span>
              </div>
              <span className="bg-[#d4af37]/10 text-[#d4af37] text-[10px] px-2 py-0.5 font-mono border border-[#d4af37]/20 uppercase">
                Active
              </span>
            </div>

            <div className="space-y-4 font-mono text-xs text-gray-300">
              <div>
                <span className="text-gray-500">{"// Client Scope Parser"}</span>
                <p className="text-white font-sans text-xs bg-[#111219] p-3 border border-gray-800 rounded mt-1">
                  {"\"I want to remodel my bathroom and add an ADU unit in Burbank. My budget is $250k and I want to start by October.\""}
                </p>
              </div>
 
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#111219] p-3 border border-gray-800 rounded">
                  <span className="text-gray-500 text-[10px] block uppercase tracking-wider">AI Classification</span>
                  <span className="text-[#d4af37] font-semibold text-xs font-sans block mt-1">ADU + Remodel</span>
                </div>
                <div className="bg-[#111219] p-3 border border-gray-800 rounded">
                  <span className="text-gray-500 text-[10px] block uppercase tracking-wider">Lead Scoring</span>
                  <span className="text-emerald-400 font-bold text-xs block mt-1">86 / 100 (HOT)</span>
                </div>
              </div>
 
              <div>
                <span className="text-gray-500">{"// Automated Draft Email Response"}</span>
                <pre className="text-[10px] text-gray-400 bg-[#111219] p-3 border border-gray-800 rounded mt-1 whitespace-pre-wrap leading-normal font-sans">
                  {"\"Dear Customer, we received your details for the ADU project in Burbank. We have allocated a Senior PM to review your scope on Tuesday...\""}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CASE STUDY: 3229 LA CLEDE AVE */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold">Featured Project</span>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight">
            3229 La Clede Ave Case Study
          </h2>
          <div className="w-16 h-1 bg-[#d4af37] my-2"></div>
          <p className="text-sm text-gray-400">
            A comprehensive addition and complete residential remodel in Los Angeles with rigorous engineering coordination.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Visual representations / Blueprints */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#090a0f] z-10 hidden lg:block"></div>
            
            <div className="glass-panel p-6 relative z-0 flex flex-col gap-4 border border-[#d4af37]/20 rounded-lg">
              <div className="relative h-64 w-full bg-[#111219] overflow-hidden flex items-center justify-center">
                {/* Simulated blueprint vector */}
                <svg className="w-full h-full text-[#d4af37]/15" viewBox="0 0 200 100" fill="none" stroke="currentColor" strokeWidth="1">
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(212,175,55,0.08)" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  {/* Drawing outlines */}
                  <path d="M 20 80 L 80 80 L 80 40 L 20 40 Z" strokeWidth="1.5" strokeDasharray="3 3" />
                  <path d="M 80 80 L 140 80 L 140 30 L 80 30 Z" strokeWidth="1.5" />
                  {/* Text notations */}
                  <text x="35" y="65" fill="#d4af37" fontSize="8" fontFamily="monospace" className="opacity-80">BEFORE REMODEL</text>
                  <text x="92" y="60" fill="#fff" fontSize="8" fontFamily="monospace" className="opacity-80">NEW ADDITION</text>
                  <line x1="80" y1="80" x2="80" y2="10" stroke="rgba(212,175,55,0.3)" />
                  <line x1="140" y1="80" x2="140" y2="10" stroke="rgba(212,175,55,0.3)" />
                </svg>
                
                {/* Cost overlay badge */}
                <div className="absolute bottom-4 left-4 bg-[#090a0f] border border-[#d4af37] px-3 py-1.5 text-xs font-mono font-bold text-white">
                  CONTRACT VALUE: $404,391
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="bg-[#111219] p-2 border border-gray-800">
                  <span className="text-gray-400 block text-[9px] uppercase">Demolition</span>
                  <span className="text-white font-semibold">Full Gut</span>
                </div>
                <div className="bg-[#111219] p-2 border border-gray-800">
                  <span className="text-gray-400 block text-[9px] uppercase">Structural</span>
                  <span className="text-white font-semibold">Approved</span>
                </div>
                <div className="bg-[#111219] p-2 border border-gray-800">
                  <span className="text-gray-400 block text-[9px] uppercase">Scope List</span>
                  <span className="text-white font-semibold">18 Categories</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details column */}
          <div className="flex flex-col gap-6 text-left">
            <div className="inline-flex self-start items-center gap-1.5 text-xs text-[#d4af37] font-semibold font-mono uppercase tracking-wider">
              <MapPin className="w-4 h-4" /> Los Angeles, CA (Silver Lake area)
            </div>
            <h3 className="font-outfit text-2xl font-bold text-white uppercase tracking-tight">
              3229 La Clede Ave Addition & Remodel
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              This case study highlights our complete project capability. Ranging from concrete slab prep and rough structural framing to luxury mechanical coordination, tile work, and kitchen cabinet fit-outs. We delivered a beautiful, permit-signed structure with total budget transparency.
            </p>

            <div className="space-y-3 mt-2 text-sm text-gray-300">
              <div className="flex gap-2.5 items-start">
                <ShieldCheck className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Professional Management:</strong> Zero coordination delays between plumbers, HVAC crews, and framing teams.
                </div>
              </div>
              <div className="flex gap-2.5 items-start">
                <ShieldCheck className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Strict Compliance:</strong> Fully coordinated inspections with Los Angeles building inspectors, ensuring zero citation delays.
                </div>
              </div>
            </div>

            <div className="mt-4 flex gap-4">
              <Link 
                href="/projects" 
                className="px-5 py-3 border border-[#d4af37] hover:bg-[#d4af37] hover:text-[#090a0f] text-white text-xs uppercase tracking-wider font-bold transition duration-300"
              >
                View Complete Scope & Costs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS TIMELINE SECTION */}
      <section className="py-20 bg-[#111219]/40 border-y border-[#d4af37]/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
            <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold">Project Timeline</span>
            <h2 className="font-outfit text-3xl font-extrabold text-white uppercase tracking-tight">
              Our Construction Workflow
            </h2>
            <p className="text-sm text-gray-400">
              How Division Construction delivers transparency and high-quality results from initial scope to final inspection sign-off.
            </p>
          </div>

          {/* Interactive Steps Visual */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {timelineSteps.map((step, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-6 border transition-all duration-300 cursor-pointer flex flex-col gap-3 relative ${
                  activeStep === idx 
                    ? "bg-[#111219] border-[#d4af37] shadow-xl translate-y-[-4px]" 
                    : "bg-[#090a0f]/80 border-gray-800 hover:border-gray-700"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className={`text-[10px] uppercase font-bold font-mono ${
                    activeStep === idx ? "text-[#d4af37]" : "text-gray-500"
                  }`}>
                    {activeStep === idx ? "Active Step" : `Phase 0${idx + 1}`}
                  </span>
                  <div className={`w-3 h-3 rounded-full ${
                    activeStep === idx ? "bg-[#d4af37] animate-pulse" : "bg-gray-800"
                  }`}></div>
                </div>

                <h3 className="text-base font-bold text-white uppercase font-outfit mt-1">{step.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
                
                <div className="border-t border-gray-800/80 pt-3 mt-2 text-[10px] text-gray-500">
                  <strong className="text-gray-400">Expected:</strong> {step.details}
                </div>

                {activeStep === idx && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#d4af37]"></span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link 
              href="/process" 
              className="text-xs uppercase tracking-widest text-[#d4af37] hover:text-white transition duration-200 font-bold"
            >
              See detailed 8-step roadmap &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* INSTAGRAM & SOCIAL UPDATES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center gap-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold font-mono">Social Updates</span>
          <h2 className="font-outfit text-3xl font-extrabold text-white uppercase tracking-tight">
            Follow Our Latest Projects
          </h2>
          <div className="w-16 h-1 bg-[#d4af37] my-2"></div>
          <p className="text-sm text-gray-300 leading-relaxed">
            Follow Division Construction on Instagram for project updates, remodel progress, jobsite photos, before-and-after transformations, and construction inspiration across Los Angeles.
          </p>
        </div>

        {/* 6-Card Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          
          {/* Card 1: Remodels */}
          <a 
            href="https://www.instagram.com/division_construction_la/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="glass-panel p-4 flex flex-col gap-4 rounded hover:border-[#d4af37]/40 transition duration-300 group relative overflow-hidden bg-[#111219]/60"
          >
            <div className="relative aspect-video bg-zinc-950 border border-gray-800/80 overflow-hidden flex items-center justify-center rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" 
                alt="Silver Lake Luxury Kitchen"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] to-transparent opacity-60"></div>
              
              {/* Media Type Icon Badge */}
              <div className="absolute top-3 right-3 bg-black/60 text-white/90 p-1.5 rounded-full backdrop-blur-md border border-white/10 opacity-80 group-hover:opacity-100 transition duration-200">
                <Camera className="w-3.5 h-3.5" />
              </div>
              
              <span className="absolute top-3 left-3 bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 text-[8px] font-mono px-2 py-0.5 uppercase tracking-wider">REMODELS</span>
              
              {/* Hover View overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-[#d4af37] scale-75 group-hover:scale-100 transition duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
            </div>
            <div className="text-left">
              <h4 className="font-outfit text-xs font-bold text-white uppercase tracking-wider">Silver Lake Luxury Kitchen</h4>
              <p className="text-[10px] text-gray-400 mt-1 leading-normal">
                Quartz countertops, custom matching walnut cabinetry, and ambient LED channel integrations.
              </p>
            </div>
          </a>

          {/* Card 2: Additions */}
          <a 
            href="https://www.instagram.com/division_construction_la/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="glass-panel p-4 flex flex-col gap-4 rounded hover:border-[#d4af37]/40 transition duration-300 group relative overflow-hidden bg-[#111219]/60"
          >
            <div className="relative aspect-video bg-zinc-950 border border-gray-800/80 overflow-hidden flex items-center justify-center rounded-sm">
              <video 
                src="https://assets.mixkit.co/videos/preview/mixkit-builder-working-at-a-construction-site-39832-large.mp4"
                poster="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                loop
                muted
                playsInline
                autoPlay
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] to-transparent opacity-60"></div>
              
              {/* Media Type Icon Badge */}
              <div className="absolute top-3 right-3 bg-black/60 text-white/90 p-1.5 rounded-full backdrop-blur-md border border-white/10 opacity-80 group-hover:opacity-100 transition duration-200">
                <Play className="w-3.5 h-3.5 fill-current" />
              </div>
              
              <span className="absolute top-3 left-3 bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 text-[8px] font-mono px-2 py-0.5 uppercase tracking-wider">ADDITIONS</span>
              
              {/* Hover View overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-[#d4af37] scale-75 group-hover:scale-100 transition duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
            </div>
            <div className="text-left">
              <h4 className="font-outfit text-xs font-bold text-white uppercase tracking-wider">West Hollywood 2nd-Story Extension</h4>
              <p className="text-[10px] text-gray-400 mt-1 leading-normal">
                Framing progress on a custom 750 sq ft master suite overlooking the canyon.
              </p>
            </div>
          </a>

          {/* Card 3: ADUs */}
          <a 
            href="https://www.instagram.com/division_construction_la/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="glass-panel p-4 flex flex-col gap-4 rounded hover:border-[#d4af37]/40 transition duration-300 group relative overflow-hidden bg-[#111219]/60"
          >
            <div className="relative aspect-video bg-zinc-950 border border-gray-800/80 overflow-hidden flex items-center justify-center rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80" 
                alt="Burbank Detached Modern ADU"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] to-transparent opacity-60"></div>
              
              {/* Media Type Icon Badge */}
              <div className="absolute top-3 right-3 bg-black/60 text-white/90 p-1.5 rounded-full backdrop-blur-md border border-white/10 opacity-80 group-hover:opacity-100 transition duration-200">
                <Camera className="w-3.5 h-3.5" />
              </div>
              
              <span className="absolute top-3 left-3 bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 text-[8px] font-mono px-2 py-0.5 uppercase tracking-wider">ADUs</span>
              
              {/* Hover View overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-[#d4af37] scale-75 group-hover:scale-100 transition duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
            </div>
            <div className="text-left">
              <h4 className="font-outfit text-xs font-bold text-white uppercase tracking-wider">Burbank Detached Modern ADU</h4>
              <p className="text-[10px] text-gray-400 mt-1 leading-normal">
                Plumbing utilities tie-in and exterior smooth sand finish stucco application.
              </p>
            </div>
          </a>

          {/* Card 4: Jobsite Progress */}
          <a 
            href="https://www.instagram.com/division_construction_la/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="glass-panel p-4 flex flex-col gap-4 rounded hover:border-[#d4af37]/40 transition duration-300 group relative overflow-hidden bg-[#111219]/60"
          >
            <div className="relative aspect-video bg-zinc-950 border border-gray-800/80 overflow-hidden flex items-center justify-center rounded-sm">
              <video 
                src="https://assets.mixkit.co/videos/preview/mixkit-hand-holding-a-hammer-and-striking-a-nail-39828-large.mp4"
                poster="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                loop
                muted
                playsInline
                autoPlay
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] to-transparent opacity-60"></div>
              
              {/* Media Type Icon Badge */}
              <div className="absolute top-3 right-3 bg-black/60 text-white/90 p-1.5 rounded-full backdrop-blur-md border border-white/10 opacity-80 group-hover:opacity-100 transition duration-200">
                <Play className="w-3.5 h-3.5 fill-current" />
              </div>
              
              <span className="absolute top-3 left-3 bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 text-[8px] font-mono px-2 py-0.5 uppercase tracking-wider">JOBSITE PROGRESS</span>
              
              {/* Hover View overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-[#d4af37] scale-75 group-hover:scale-100 transition duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
            </div>
            <div className="text-left">
              <h4 className="font-outfit text-xs font-bold text-white uppercase tracking-wider">Foundation Concrete Pour</h4>
              <p className="text-[10px] text-gray-400 mt-1 leading-normal">
                Inspecting grade beams and steel rebar installation before pouring the structural slab.
              </p>
            </div>
          </a>

          {/* Card 5: Before/After Transformations */}
          <a 
            href="https://www.instagram.com/division_construction_la/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="glass-panel p-4 flex flex-col gap-4 rounded hover:border-[#d4af37]/40 transition duration-300 group relative overflow-hidden bg-[#111219]/60"
          >
            <div className="relative aspect-video bg-zinc-950 border border-gray-800/80 overflow-hidden flex items-center justify-center rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80" 
                alt="La Clede Drywall Finish"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] to-transparent opacity-60"></div>
              
              {/* Media Type Icon Badge */}
              <div className="absolute top-3 right-3 bg-black/60 text-white/90 p-1.5 rounded-full backdrop-blur-md border border-white/10 opacity-80 group-hover:opacity-100 transition duration-200">
                <Camera className="w-3.5 h-3.5" />
              </div>
              
              <span className="absolute top-3 left-3 bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 text-[8px] font-mono px-2 py-0.5 uppercase tracking-wider">BEFORE / AFTER</span>
              
              {/* Hover View overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-[#d4af37] scale-75 group-hover:scale-100 transition duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
            </div>
            <div className="text-left">
              <h4 className="font-outfit text-xs font-bold text-white uppercase tracking-wider">La Clede Drywall Finish</h4>
              <p className="text-[10px] text-gray-400 mt-1 leading-normal">
                Watch the rough timber frames morph into seamless, level-4 smooth painted walls.
              </p>
            </div>
          </a>

          {/* Card 6: Construction Updates */}
          <a 
            href="https://www.instagram.com/division_construction_la/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="glass-panel p-4 flex flex-col gap-4 rounded hover:border-[#d4af37]/40 transition duration-300 group relative overflow-hidden bg-[#111219]/60"
          >
            <div className="relative aspect-video bg-zinc-950 border border-gray-800/80 overflow-hidden flex items-center justify-center rounded-sm">
              <video 
                src="https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-apartment-41619-large.mp4"
                poster="https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=600&q=80"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                loop
                muted
                playsInline
                autoPlay
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] to-transparent opacity-60"></div>
              
              {/* Media Type Icon Badge */}
              <div className="absolute top-3 right-3 bg-black/60 text-white/90 p-1.5 rounded-full backdrop-blur-md border border-white/10 opacity-80 group-hover:opacity-100 transition duration-200">
                <Play className="w-3.5 h-3.5 fill-current" />
              </div>
              
              <span className="absolute top-3 left-3 bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 text-[8px] font-mono px-2 py-0.5 uppercase tracking-wider">CONSTRUCTION UPDATES</span>
              
              {/* Hover View overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-[#d4af37] scale-75 group-hover:scale-100 transition duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
            </div>
            <div className="text-left">
              <h4 className="font-outfit text-xs font-bold text-white uppercase tracking-wider">Zoned MEP Systems Layout</h4>
              <p className="text-[10px] text-gray-400 mt-1 leading-normal">
                PEX plumbing repipes, secondary 200A subpanels, and Title-24 energy compliant designs.
              </p>
            </div>
          </a>

        </div>

        {/* CTA Follow Button */}
        <div className="text-center">
          <a 
            href="https://www.instagram.com/division_construction_la/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#d4af37] hover:bg-white text-[#090a0f] text-xs uppercase tracking-wider font-extrabold transition duration-300 border border-[#d4af37]"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            Follow @division_construction_la
          </a>
        </div>
      </section>

      {/* FINAL CONTACT CTA */}
      <section className="py-20 bg-[#111219]/60 border-t border-[#d4af37]/10 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-at-b from-[#d4af37]/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
          <span className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-bold">Ready to Start?</span>
          <h2 className="font-outfit text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
            Let&apos;s Build Your Dream Project Together
          </h2>
          <p className="text-sm text-gray-300 max-w-2xl leading-relaxed">
            Whether you want to build a custom detached ADU, remodel your home, or need professional permit management in West Hollywood, Beverly Hills, or Silver Lake. Get started today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Link 
              href="/intake" 
              className="px-8 py-4 bg-[#d4af37] hover:bg-white text-[#090a0f] text-xs uppercase tracking-wider font-extrabold transition duration-300 border border-[#d4af37]"
            >
              Start Intake Form
            </Link>
            <Link 
              href="/contact" 
              className="px-8 py-4 bg-transparent border border-gray-700 hover:border-gray-500 text-white text-xs uppercase tracking-wider font-extrabold transition duration-300"
            >
              Contact Office
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
