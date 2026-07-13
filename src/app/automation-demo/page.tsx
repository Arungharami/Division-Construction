"use client";

import { useState } from "react";
import { 
  Cpu, 
  Search, 
  FileText, 
  Mail, 
  LayoutDashboard, 
  Sparkles, 
  Check, 
  ArrowRight,
  ClipboardList
} from "lucide-react";
import { generateProposalSummary, ProposalSummaryResult } from "@/lib/ai";

export default function AutomationDemo() {
  const [inputText, setInputText] = useState(
    `PROPOSAL FOR 3229 LA CLEDE AVE RENOVATION
Contract value is set to $404,391.
This scope covers demolition of existing frame structures, grading site flat, pouring concrete foundation slab per structural calculations. Wood wall framing using premium lumber. MEP scopes include plumbing re-piping, upgrading primary electrical panel to 200A, and HVAC mini-split installation. High-end finishes: kitchen cabinets, tiling in bathrooms, and final drywall coat.
Note: City permit checks, planning stamp fees, and architectural calculations are owner responsibility (excluded).`
  );

  const [parsing, setParsing] = useState(false);
  const [result, setResult] = useState<ProposalSummaryResult | null>(null);

  const handleParse = () => {
    setParsing(true);
    setTimeout(() => {
      const summary = generateProposalSummary(inputText);
      setResult(summary);
      setParsing(false);
    }, 1500);
  };

  const featureList = [
    {
      title: "Smart Lead Capture",
      desc: "Collects and organizes incoming construction leads, scoring priority and urgency values instantly.",
      icon: Search
    },
    {
      title: "AI Proposal Summary",
      desc: "Converts long, complex construction contract PDFs into simplified client-friendly bullet points.",
      icon: FileText
    },
    {
      title: "Scope-of-Work Organizer",
      desc: "Categorizes project details into structural groups (framing, concrete, plumbing, roofing, interior finishes).",
      icon: ClipboardList
    },
    {
      title: "Client Follow-Up Generator",
      desc: "Drafts professional, highly contextual follow-up emails based on client feedback or proposal status.",
      icon: Mail
    },
    {
      title: "Admin Dashboard",
      desc: "A unified kanban view showing leads progress, uploaded plans, notes, and AI scoring metrics.",
      icon: LayoutDashboard
    },
    {
      title: "Case Study Builder",
      desc: "Transforms completed projects and signed contracts into high-converting portfolio website case studies.",
      icon: Sparkles
    }
  ];

  return (
    <div className="blueprint-grid min-h-screen py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-at-t from-[#d4af37]/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold">Automation Platform</span>
        <h1 className="font-outfit text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
          Lead.AI Automation Engine
        </h1>
        <div className="w-16 h-1 bg-[#d4af37] my-2"></div>
        <p className="text-sm text-gray-400">
          Discover how Division Construction coordinates complex building operations with automated communication.
        </p>
      </div>

      {/* 2-Column features list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {featureList.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div key={idx} className="glass-panel p-6 rounded glass-panel-hover text-left flex flex-col gap-3">
              <div className="w-9 h-9 border border-[#d4af37]/30 flex items-center justify-center bg-[#111219]">
                <Icon className="w-4 h-4 text-[#d4af37]" />
              </div>
              <h3 className="font-outfit text-sm font-bold text-white uppercase tracking-wider">{feat.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{feat.desc}</p>
            </div>
          );
        })}
      </div>

      {/* LIVE SANDBOX SECTION */}
      <section className="bg-[#111219]/60 border border-[#d4af37]/20 rounded-lg p-6 sm:p-10 text-left mb-16">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-gray-800 pb-6 mb-8">
          <div>
            <span className="text-xs text-[#d4af37] font-mono uppercase tracking-wider block mb-1">Interactive Sandbox</span>
            <h2 className="font-outfit text-2xl font-extrabold text-white uppercase">
              Try the AI Proposal Parser
            </h2>
          </div>
          <span className="text-[10px] text-gray-500 font-mono">POWERED BY LEAD-AI.US</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Input text area */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-[10px] uppercase font-bold text-gray-400 font-mono">Raw Proposal Text (Edit to test)</span>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={8}
              className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-4 text-xs font-mono text-gray-300 focus:outline-none rounded leading-normal"
            ></textarea>
            
            <button
              onClick={handleParse}
              disabled={parsing}
              className="py-3.5 bg-[#d4af37] hover:bg-white text-[#090a0f] text-xs uppercase tracking-wider font-bold transition duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {parsing ? (
                <>
                  <Cpu className="w-4 h-4 animate-spin" />
                  Running Lead-AI Parser...
                </>
              ) : (
                <>
                  Run AI Proposal summary
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* AI Output Result Display */}
          <div className="lg:col-span-7">
            {result ? (
              <div className="bg-[#090a0f] border border-gray-800 rounded p-6 flex flex-col gap-4 font-mono text-xs text-gray-300 animate-[fadeIn_0.4s_ease-out]">
                
                <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                  <span className="text-gray-500">{"// Lead-AI.us Parser Result"}</span>
                  <span className="text-[#d4af37] font-bold">VALUATION: ${result.proposalTotal.toLocaleString()}</span>
                </div>

                {/* Summary */}
                <div>
                  <span className="text-gray-500 text-[10px] block mb-1">AI CLIENT SUMMARY:</span>
                  <p className="text-white text-xs font-sans leading-relaxed bg-[#111219] p-3 border border-gray-800/60 rounded">
                    {result.summary}
                  </p>
                </div>

                {/* Scopes & Exclusions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-500 text-[10px] block mb-1">EXTRACTED SCOPES:</span>
                    <ul className="text-[10px] space-y-1 bg-[#111219] p-3 border border-gray-800/60 rounded font-sans leading-relaxed text-gray-400">
                      {result.scopes.slice(0, 3).map((s, idx) => (
                        <li key={idx} className="flex gap-1.5 items-start">
                          <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          <span>{s.category}</span>
                        </li>
                      ))}
                      <li className="text-[9px] text-[#d4af37] font-bold">and 15 other detail cost centers...</li>
                    </ul>
                  </div>

                  <div>
                    <span className="text-gray-500 text-[10px] block mb-1">IDENTIFIED EXCLUSIONS:</span>
                    <ul className="text-[10px] space-y-1 bg-[#111219] p-3 border border-gray-800/60 rounded font-sans leading-relaxed text-red-300/80">
                      {result.exclusions.slice(0, 2).map((exc: string, idx: number) => (
                        <li key={idx} className="flex gap-1.5 items-start">
                          <span className="text-red-400 flex-shrink-0 mt-0.5">•</span>
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Email follow-up */}
                <div>
                  <span className="text-gray-500 text-[10px] block mb-1">AUTO-GENERATED FOLLOW-UP EMAIL DRAFT:</span>
                  <pre className="text-[10px] leading-relaxed text-gray-400 bg-[#111219] p-3 border border-gray-800/60 rounded whitespace-pre-wrap font-sans">
                    {result.followUpText}
                  </pre>
                </div>

              </div>
            ) : (
              <div className="h-full border border-gray-800 bg-[#090a0f]/60 rounded-lg p-12 flex flex-col items-center justify-center text-center text-gray-500">
                <Cpu className="w-10 h-10 text-gray-600 mb-3 animate-pulse" />
                <span className="text-xs uppercase font-bold tracking-widest block">Awaiting Parse Request</span>
                <p className="text-[11px] max-w-xs mt-2">
                  Paste raw contract paragraphs on the left and click &quot;Run AI Proposal summary&quot; to extract structural metadata.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Powered by Badge bottom */}
      <div className="text-center">
        <a 
          href="https://lead-ai.us" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 border border-[#d4af37]/30 hover:border-[#d4af37] text-xs font-bold text-[#d4af37] uppercase tracking-widest bg-[#111219] transition"
        >
          Powered by Lead-AI.us
        </a>
      </div>

    </div>
  );
}
