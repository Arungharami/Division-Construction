"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Target, Award, Users, FileText } from "lucide-react";
import Link from "next/link";

export default function About() {
  return (
    <div className="blueprint-grid min-h-screen py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-at-t from-[#d4af37]/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold">Company Story</span>
        <h1 className="font-outfit text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
          Who We Are
        </h1>
        <div className="w-16 h-1 bg-[#d4af37] my-2"></div>
        <p className="text-sm text-gray-400">
          Blending high-end architectural craftsmanship with modern AI-driven communication.
        </p>
      </div>

      {/* Narrative grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        
        {/* Left Column: Narrative */}
        <div className="flex flex-col gap-6 text-left">
          <h2 className="font-outfit text-2xl font-bold text-white uppercase tracking-wider">
            Licensed California General Contractor
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed">
            Division Construction (License #1093678) is a premier general contractor based in Los Angeles, California. We specialize in residential home additions, luxury remodeling, ADU/JADU construction, and comprehensive project management.
          </p>
          <p className="text-sm text-gray-400 leading-relaxed">
            We understand that construction can be overwhelming. That is why we did not just build another contracting crew—we built a technology-first operation. By partnering with <strong>Lead-AI.us</strong>, we organize architectural plans, break down complex scopes of work, and keep clients updated with instant summaries and transparent estimates.
          </p>

          <div className="flex items-center gap-4 bg-[#111219]/60 p-4 border border-[#d4af37]/20 rounded-lg">
            <ShieldCheck className="w-10 h-10 text-[#d4af37]" />
            <div className="text-xs">
              <strong className="text-white block uppercase">Active License & Insurance</strong>
              <span className="text-gray-400">CA license #1093678. Fully bonded and insured for multi-scale residential structural builds.</span>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Wireframe grid / Values */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-panel p-6 flex flex-col gap-2 rounded">
            <Target className="w-6 h-6 text-[#d4af37]" />
            <span className="font-bold text-white text-sm uppercase">Mission</span>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Delivering high-quality additions and remodels across SoCal with zero administrative delays or hidden fees.
            </p>
          </div>
          <div className="glass-panel p-6 flex flex-col gap-2 rounded">
            <Cpu className="w-6 h-6 text-[#d4af37]" />
            <span className="font-bold text-white text-sm uppercase">Innovation</span>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Integrating automated proposal summaries, scope mapping, and instant communications.
            </p>
          </div>
          <div className="glass-panel p-6 flex flex-col gap-2 rounded">
            <Award className="w-6 h-6 text-[#d4af37]" />
            <span className="font-bold text-white text-sm uppercase">Quality</span>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Vetted master framing teams, licensed MEP plumbers, and certified HVAC mechanics.
            </p>
          </div>
          <div className="glass-panel p-6 flex flex-col gap-2 rounded">
            <Users className="w-6 h-6 text-[#d4af37]" />
            <span className="font-bold text-white text-sm uppercase">Partnership</span>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Collaborating directly with developers, architectural firms, and homeowners in Los Angeles.
            </p>
          </div>
        </div>

      </div>

      {/* Technology & Construction Advantage Section */}
      <section className="bg-[#111219]/40 border border-[#d4af37]/20 p-8 sm:p-12 mb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-3xl flex flex-col gap-6 text-left relative z-10">
          <span className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-semibold font-mono">Lead-AI.us Integration</span>
          <h2 className="font-outfit text-3xl font-extrabold text-white uppercase tracking-tight">
            The Technology Advantage
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed">
            In standard contracting, estimates are sent as 30-page complex PDF lists. Clients struggle to see what is included (concrete vs. doors) and what is excluded (permit fees).
          </p>
          <p className="text-sm text-gray-400 leading-relaxed">
            At Division Construction, we run every plan through our Lead-AI.us automation. This automatically classifies building scopes into <strong>Concrete, Framing, Drywall, Plumbing, Electrical, HVAC, Roofing, and Finishes</strong>. Clients receive a dynamic dashboard link showing exact parameters, urgency scoring, and transparent exclusion reviews.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
            <div className="border border-gray-800 p-4 bg-[#090a0f]/60">
              <span className="text-xs text-[#d4af37] font-mono block">STAGE 01</span>
              <strong className="text-white text-xs block mt-1">Smart Plan Parse</strong>
              <p className="text-[10px] text-gray-400 mt-1">AI reads architectural drafts, detailing exact project requirements.</p>
            </div>
            <div className="border border-gray-800 p-4 bg-[#090a0f]/60">
              <span className="text-xs text-[#d4af37] font-mono block">STAGE 02</span>
              <strong className="text-white text-xs block mt-1">Categorized Scope</strong>
              <p className="text-[10px] text-gray-400 mt-1">Every cost code is grouped transparently (e.g. 3229 La Clede layout).</p>
            </div>
            <div className="border border-gray-800 p-4 bg-[#090a0f]/60">
              <span className="text-xs text-[#d4af37] font-mono block">STAGE 03</span>
              <strong className="text-white text-xs block mt-1">Instant Follow-up</strong>
              <p className="text-[10px] text-gray-400 mt-1">Auto-generated email summaries keep scheduling prompt and accurate.</p>
            </div>
          </div>

          <div className="mt-4">
            <Link 
              href="/automation-demo" 
              className="inline-flex items-center gap-1.5 text-xs text-[#d4af37] hover:text-white transition duration-200 font-bold uppercase tracking-wider"
            >
              See our AI Proposal parsing demo &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <div className="text-center bg-[#111219]/60 border-t border-[#d4af37]/10 pt-16 pb-8">
        <h3 className="font-outfit text-xl font-bold text-white uppercase tracking-wider mb-2">
          Work with Los Angeles&apos; Premier Tech-Driven Contractor
        </h3>
        <p className="text-xs text-gray-400 max-w-md mx-auto mb-6">
          Schedule your initial design and feasibility site-visit within our active Southern California service area.
        </p>
        <Link 
          href="/intake" 
          className="px-6 py-3 bg-[#d4af37] text-[#090a0f] text-xs font-bold uppercase tracking-wider transition-all duration-300 border border-[#d4af37] hover:bg-white hover:text-[#090a0f]"
        >
          Consultation Request
        </Link>
      </div>

    </div>
  );
}
