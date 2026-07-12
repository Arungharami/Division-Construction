"use client";

import { useState, ElementType } from "react";
import { 
  PhoneCall, 
  MapPin, 
  FileSpreadsheet, 
  Briefcase, 
  FileSignature, 
  Calendar, 
  Hammer, 
  ShieldAlert, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft
} from "lucide-react";
import Link from "next/link";

interface ProcessStep {
  phase: string;
  title: string;
  desc: string;
  expectText: string;
  timeline: string;
  icon: ElementType;
}

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const steps: ProcessStep[] = [
    {
      phase: "01",
      title: "Consultation",
      desc: "Initial discussion of your project requirements, goals, budget parameters, and timeline expectations.",
      expectText: "We collect your requirements, cross-reference plans if available, and create a Lead-AI project profile.",
      timeline: "1-2 days",
      icon: PhoneCall
    },
    {
      phase: "02",
      title: "Site Visit",
      desc: "On-site walk-through to analyze dimensions, framing access, plumbing lines, utility panel layout, and grading.",
      expectText: "A project supervisor visits your site to verify dimensions and physical logistics (e.g. concrete access).",
      timeline: "2-3 days from consultation",
      icon: MapPin
    },
    {
      phase: "03",
      title: "Scope Review",
      desc: "Detailed drafting of all tasks (grading, plumbing, electrical, framing, roof, drywall, cabinets, paints, sitework).",
      expectText: "We map out tasks in 18 core categories so you know exactly what work is performed.",
      timeline: "3-5 days",
      icon: Search
    },
    {
      phase: "04",
      title: "Estimate",
      desc: "Generating the total proposal. Complete breakdown of structural, finishes, materials allowance, and exclusions.",
      expectText: "Receive an itemized quote. Exclusions (like city permit checks) are listed in simple, client-friendly tables.",
      timeline: "5-7 days from site visit",
      icon: Calculator
    },
    {
      phase: "05",
      title: "Design / Permit",
      desc: "Submitting architectural blueprints to Los Angeles Building & Safety and coordinating plan check reviews.",
      expectText: "Coordinating comments with structural engineers and city officials to secure active construction permits.",
      timeline: "4-12 weeks (depends on city)",
      icon: DraftingCompass
    },
    {
      phase: "06",
      title: "Construction",
      desc: "Trenching foundation, concrete slabs, rough framing, MEP rough-ins, insulation, drywall, and luxury finishes.",
      expectText: "Our crews execute the build. Daily updates are sent, detailing completed tasks.",
      timeline: "Variable (6-24 weeks)",
      icon: Hammer
    },
    {
      phase: "07",
      title: "QA/QC Checks",
      desc: "Rigorous quality checks at structural framing, MEP routing, insulation, and paint stages.",
      expectText: "We perform internal audits ahead of city inspector site visits to ensure 100% compliance.",
      timeline: "Continuous during build",
      icon: ShieldAlert
    },
    {
      phase: "08",
      title: "Final Walkthrough",
      desc: "Completing touch-up paint, cleaning site debris, fixture checkouts, and key handover.",
      expectText: "Walkthrough with the principal contractor. Sign-off, permit closure, and warranty handbook delivery.",
      timeline: "1-2 days",
      icon: CheckCircle2
    }
  ];

  const handleNext = () => {
    setActiveStep((prev) => (prev === steps.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveStep((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
  };

  const ActiveIcon = steps[activeStep].icon;

  return (
    <div className="blueprint-grid min-h-screen py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-at-t from-[#d4af37]/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold">Project Timeline</span>
        <h1 className="font-outfit text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
          Our Construction Process
        </h1>
        <div className="w-16 h-1 bg-[#d4af37] my-2"></div>
        <p className="text-sm text-gray-400">
          A step-by-step roadmap from initial feasibility to final key handover.
        </p>
      </div>

      {/* Horizontal Timeline Bar - 3D Perspective Grid */}
      <div className="timeline-perspective relative overflow-x-auto pb-8 mb-12 flex justify-between gap-4 border-b border-gray-800 scrollbar-thin">
        {steps.map((step, idx) => {
          const StepIcon = step.icon;
          return (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`timeline-card-3d flex-shrink-0 w-36 p-4 rounded text-left transition-all duration-300 ${
                activeStep === idx 
                  ? "bg-[#111219] border-[#d4af37] border-2 shadow-2xl scale-105" 
                  : "bg-[#090a0f]/60 border border-gray-800 hover:border-gray-700"
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className={`text-[10px] font-mono font-bold ${
                  activeStep === idx ? "text-[#d4af37]" : "text-gray-500"
                }`}>
                  Phase {step.phase}
                </span>
                <StepIcon className={`w-3.5 h-3.5 ${
                  activeStep === idx ? "text-[#d4af37]" : "text-gray-400"
                }`} />
              </div>
              <span className="text-xs font-bold text-white uppercase block truncate">{step.title}</span>
              <span className="text-[9px] text-gray-500 block mt-1">{step.timeline}</span>
            </button>
          );
        })}
      </div>

      {/* Detailed Step Review Panel (Glassmorphism card) */}
      <div className="glass-panel p-8 sm:p-12 rounded-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#d4af37]/20 relative overflow-hidden bg-[#111219]/70 mb-16">
        
        {/* Navigation Buttons for the panel */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button 
            onClick={handlePrev}
            className="w-8 h-8 rounded border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#d4af37] transition bg-[#090a0f]"
            title="Previous step"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button 
            onClick={handleNext}
            className="w-8 h-8 rounded border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#d4af37] transition bg-[#090a0f]"
            title="Next step"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Phase large display */}
        <div className="lg:col-span-4 flex flex-col gap-3 justify-center items-center lg:items-start text-center lg:text-left border-b lg:border-b-0 lg:border-r border-gray-800 pb-8 lg:pb-0 lg:pr-8">
          <span className="font-mono text-7xl font-extrabold text-[#d4af37]/15">
            P.{steps[activeStep].phase}
          </span>
          <div className="w-16 h-16 border border-[#d4af37]/30 flex items-center justify-center bg-[#090a0f] rounded-full">
            <ActiveIcon className="w-8 h-8 text-[#d4af37]" />
          </div>
          <h2 className="font-outfit text-2xl font-extrabold text-white uppercase tracking-wider mt-2">
            {steps[activeStep].title}
          </h2>
          <span className="text-xs text-gray-400 font-mono">
            Approx. duration: <strong className="text-[#d4af37]">{steps[activeStep].timeline}</strong>
          </span>
        </div>

        {/* Explanation text */}
        <div className="lg:col-span-8 flex flex-col gap-6 text-left">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-500 tracking-widest block mb-1">Scope of Action</span>
            <p className="text-base text-gray-200 leading-relaxed">
              {steps[activeStep].desc}
            </p>
          </div>

          <div className="bg-[#090a0f]/60 p-5 border border-gray-800 rounded">
            <span className="text-[10px] uppercase font-bold text-[#d4af37] tracking-widest block mb-2">What you can expect</span>
            <p className="text-xs text-gray-300 leading-relaxed">
              {steps[activeStep].expectText}
            </p>
          </div>

          <div className="flex gap-4 items-center">
            <Link 
              href="/intake" 
              className="px-5 py-2.5 bg-[#d4af37] hover:bg-white text-[#090a0f] text-xs uppercase tracking-wider font-bold transition duration-300 border border-[#d4af37]"
            >
              Start Intake File
            </Link>
            <Link 
              href="/projects" 
              className="text-xs text-gray-400 hover:text-white hover:underline uppercase tracking-widest font-semibold flex items-center gap-1"
            >
              See Real Case Study <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
