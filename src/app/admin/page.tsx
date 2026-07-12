"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  getLeads, 
  updateLead, 
  deleteLead, 
  resetLeads,
  LeadRecord 
} from "@/lib/firebase";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  TrendingUp, 
  Clock, 
  FileText, 
  Lock, 
  Cpu, 
  ChevronRight, 
  ChevronLeft,
  Trash2,
  CheckCircle,
  FileCheck2,
  RefreshCw,
  AlertTriangle
} from "lucide-react";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("division2026"); // prefilled for easy demonstration!
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);
  const [editingNotes, setEditingNotes] = useState("");
  const [editingSummary, setEditingSummary] = useState("");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showScoreBreakdown, setShowScoreBreakdown] = useState(false);

  const stages: LeadRecord['status'][] = [
    "New", "Reviewed", "Consultation Scheduled", "Estimate Needed", 
    "Proposal Sent", "Follow-Up", "Converted", "Closed"
  ];

  const fetchLeads = useCallback(async () => {
    const list = await getLeads();
    setLeads(list);
    if (list.length > 0 && !selectedLead) {
      setSelectedLead(list[0]);
      setEditingNotes(list[0].notes || "");
      setEditingSummary(list[0].aiSummary || "");
    }
  }, [selectedLead]);

  useEffect(() => {
    let active = true;
    if (isAuthenticated) {
      getLeads().then((list) => {
        if (!active) return;
        setLeads(list);
        if (list.length > 0) {
          setSelectedLead((prev) => {
            if (prev) return prev;
            setEditingNotes(list[0].notes || "");
            setEditingSummary(list[0].aiSummary || "");
            return list[0];
          });
        }
      });
    }
    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "division2026") {
      setIsAuthenticated(true);
    } else {
      alert("Invalid Access Code. Use 'division2026' for testing.");
    }
  };

  const handleSelectLead = (lead: LeadRecord) => {
    setSelectedLead(lead);
    setEditingNotes(lead.notes || "");
    setEditingSummary(lead.aiSummary || "");
  };

  const handleSaveNotesAndSummary = async () => {
    if (!selectedLead) return;
    const updated = {
      ...selectedLead,
      notes: editingNotes,
      aiSummary: editingSummary
    };
    await updateLead(updated);
    setSelectedLead(updated);
    
    // Update local list
    setLeads(prev => prev.map(l => l.id === updated.id ? updated : l));
    alert("AI Lead Record successfully updated.");
  };

  const handleMoveStage = async (direction: 'next' | 'prev') => {
    if (!selectedLead) return;
    const currentIdx = stages.indexOf(selectedLead.status);
    let nextIdx = currentIdx;

    if (direction === 'next' && currentIdx < stages.length - 1) {
      nextIdx += 1;
    } else if (direction === 'prev' && currentIdx > 0) {
      nextIdx -= 1;
    }

    if (nextIdx !== currentIdx) {
      const updated = {
        ...selectedLead,
        status: stages[nextIdx]
      };
      await updateLead(updated);
      setSelectedLead(updated);
      setLeads(prev => prev.map(l => l.id === updated.id ? updated : l));
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to remove this lead record?")) return;
    await deleteLead(id);
    const updatedLeads = leads.filter(l => l.id !== id);
    setLeads(updatedLeads);
    if (updatedLeads.length > 0) {
      setSelectedLead(updatedLeads[0]);
    } else {
      setSelectedLead(null);
    }
  };

  const handleResetDemoData = async () => {
    if (!confirm("Are you sure you want to reset all dashboard leads to default mock entries? This will delete custom records.")) return;
    const defaultLeads = await resetLeads();
    setLeads(defaultLeads);
    if (defaultLeads.length > 0) {
      setSelectedLead(defaultLeads[0]);
      setEditingNotes(defaultLeads[0].notes || "");
      setEditingSummary(defaultLeads[0].aiSummary || "");
    } else {
      setSelectedLead(null);
    }
    alert("Sandbox data restored to default mock leads.");
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (!isAuthenticated) {
    return (
      <div className="blueprint-grid min-h-screen flex items-center justify-center py-16 px-4">
        <div className="glass-panel p-8 rounded-lg max-w-sm w-full text-center flex flex-col gap-5 border border-[#d4af37]/20 bg-[#111219]/90 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-[#d4af37]"></div>
          <div className="w-12 h-12 rounded-full border border-[#d4af37]/30 bg-[#090a0f] flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5 text-[#d4af37]" />
          </div>
          <div>
            <h2 className="font-outfit text-xl font-bold text-white uppercase tracking-wider">
              Division Admin Portal
            </h2>
            <p className="text-xs text-gray-400 mt-2">
              Authentication required to access Lead-AI.us automation logs.
            </p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4 text-left">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase font-bold text-gray-500 font-mono">Access Passcode</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter access code"
                className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2.5 text-xs text-white focus:outline-none rounded font-mono"
              />
              <span className="text-[9px] text-gray-500 mt-1">
                Demo code: <strong className="text-gray-300 font-mono">division2026</strong>
              </span>
            </div>

            <button
              type="submit"
              className="py-3 bg-[#d4af37] hover:bg-white text-[#090a0f] text-xs uppercase tracking-wider font-bold transition duration-300 border border-[#d4af37] cursor-pointer"
            >
              Authorize Credentials
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="blueprint-grid min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-6 text-left animate-[fadeIn_0.4s_ease-out]">
      
      {/* Dashboard Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-800 pb-4">
        <div>
          <div className="flex items-center gap-1 text-[10px] font-mono text-[#d4af37] uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            Lead-AI.us Admin Operations
          </div>
          <h1 className="font-outfit text-2xl font-extrabold text-white uppercase mt-1">
            Division Construction Lead Pipeline
          </h1>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={fetchLeads} 
            className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-800 text-[10px] font-mono uppercase text-gray-400 hover:text-white transition bg-[#090a0f] cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" /> Refresh Leads
          </button>
        </div>
      </div>

      {/* Demo Warning Banner */}
      <div className="bg-[#d4af37]/10 border border-[#d4af37]/30 p-4 text-xs text-gray-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 rounded">
        <div className="flex gap-2.5 items-start">
          <AlertTriangle className="w-4 h-4 text-[#d4af37] flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-white uppercase tracking-wider text-[10px] block">Demonstration Dashboard (Sandbox Mode)</strong>
            <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">
              This dashboard operates on browser local storage. Production database sync, SendGrid email APIs, and SMS dispatch are currently simulated. <strong className="text-[#d4af37]">Production-grade authentication is required before commercial use.</strong>
            </p>
          </div>
        </div>
        <button
          onClick={handleResetDemoData}
          className="px-3.5 py-1.5 bg-[#d4af37] hover:bg-white text-[#090a0f] text-[10px] font-bold uppercase tracking-wider transition whitespace-nowrap cursor-pointer border border-[#d4af37]"
        >
          Reset Demo Data
        </button>
      </div>

      {/* Grid: 3-Col layout (Left list, right details panel) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: PIPELINE LEADS LIST (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider font-mono">Active Intake Pipeline ({leads.length})</span>
          
          <div className="flex flex-col gap-3 max-h-[600px] overflow-y-auto pr-1">
            {leads.length > 0 ? (
              leads.map((lead) => (
                <div 
                  key={lead.id}
                  onClick={() => handleSelectLead(lead)}
                  className={`p-4 border text-left cursor-pointer rounded transition-all duration-200 ${
                    selectedLead?.id === lead.id 
                      ? "bg-[#111219] border-[#d4af37] shadow-xl" 
                      : "bg-[#090a0f]/80 border-gray-800 hover:border-gray-700"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-bold text-white text-xs uppercase truncate max-w-[150px] block">{lead.name}</span>
                    
                    <div className="flex gap-1.5 items-center font-mono">
                      <span className={`text-[8px] px-1.5 py-0.5 rounded font-bold uppercase ${
                        lead.leadScore >= 80 
                          ? "bg-red-500/10 text-red-400 border border-red-500/20" 
                          : lead.leadScore >= 50 
                            ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20" 
                            : "bg-gray-500/10 text-gray-400 border border-gray-500/20"
                      }`}>
                        Score: {lead.leadScore}
                      </span>
                    </div>
                  </div>

                  <span className="text-[9px] font-mono text-[#d4af37] block mt-1">{lead.projectType}</span>
                  
                  <div className="text-[10px] text-gray-400 mt-2 line-clamp-2">
                    {lead.description}
                  </div>

                  <div className="border-t border-gray-800/80 pt-2 mt-3 flex justify-between items-center text-[9px] text-gray-500">
                    <span className="bg-[#090a0f] px-1.5 py-0.5 border border-gray-800 text-gray-300 font-bold uppercase rounded">
                      {lead.status}
                    </span>
                    <span>{new Date(lead.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="border border-gray-800 p-8 text-center text-xs text-gray-500 bg-[#090a0f]/60 rounded">
                No active leads found. Submit some from the Intake Form.
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: LEAD SPECIFIC DETAILS (7 cols) */}
        <div className="lg:col-span-7">
          {selectedLead ? (
            <div className="glass-panel p-6 sm:p-8 rounded-lg border border-gray-800 bg-[#111219]/60 flex flex-col gap-6">
              
              {/* Header Info */}
              <div className="flex justify-between items-start gap-4 border-b border-gray-800 pb-4">
                <div>
                  <span className="text-[9px] uppercase font-bold text-gray-500 font-mono tracking-wider">Lead Record Summary</span>
                  <h2 className="font-outfit text-xl font-bold text-white uppercase mt-0.5">{selectedLead.name}</h2>
                  
                  <div className="flex gap-4 items-center text-[10px] font-mono text-gray-400 mt-2">
                    <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-[#d4af37]" /> {selectedLead.phone}</span>
                    <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-[#d4af37]" /> {selectedLead.email}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="flex gap-1.5 items-center">
                    <button 
                      onClick={() => handleMoveStage('prev')} 
                      className="p-1 border border-gray-800 rounded bg-[#090a0f] hover:text-white text-gray-400 transition"
                      title="Move stage back"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    
                    <span className="bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/30 text-[10px] px-2.5 py-1 rounded font-bold uppercase">
                      {selectedLead.status}
                    </span>

                    <button 
                      onClick={() => handleMoveStage('next')} 
                      className="p-1 border border-gray-800 rounded bg-[#090a0f] hover:text-white text-gray-400 transition"
                      title="Move stage next"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button 
                    onClick={() => handleDeleteLead(selectedLead.id)} 
                    className="text-[10px] text-red-400 hover:text-red-300 font-mono flex items-center gap-1 transition cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" /> Delete Record
                  </button>
                </div>
              </div>

              {/* Expandable Lead Score Breakdown */}
              <div className="border border-gray-800 bg-[#090a0f] rounded overflow-hidden">
                <button
                  onClick={() => setShowScoreBreakdown(!showScoreBreakdown)}
                  className="w-full flex justify-between items-center px-4 py-2.5 text-xs text-gray-300 hover:text-white transition bg-[#0d0e15] border-none outline-none cursor-pointer"
                >
                  <span className="flex items-center gap-1.5 font-bold uppercase text-[10px] text-[#d4af37]">
                    <Cpu className="w-3.5 h-3.5" />
                    How this lead score was calculated (Score: {selectedLead.leadScore}/100)
                  </span>
                  <span className="text-[10px] font-bold uppercase text-gray-500 font-mono">
                    {showScoreBreakdown ? "Hide Details ▲" : "Show Details ▼"}
                  </span>
                </button>
                
                {showScoreBreakdown && (
                  <div className="p-4 border-t border-gray-800 text-[11px] text-gray-400 space-y-3 leading-relaxed">
                    <p className="font-semibold text-white uppercase text-[9px] tracking-widest font-mono">
                      Transparent, Configurable, Rule-Based Lead Qualification:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[10px]">
                      <div className="bg-[#111219] p-2 border border-gray-800 rounded">
                        <span className="text-[#d4af37] block font-bold">1. Base Score: 50 pts</span>
                        <span className="text-gray-500 mt-0.5 block">Standard default starting point</span>
                      </div>
                      <div className="bg-[#111219] p-2 border border-gray-800 rounded">
                        <span className="text-[#d4af37] block font-bold">2. Budget Fit:</span>
                        <span className="text-white mt-0.5 block">
                          {selectedLead.budgetRange.includes("500k") || selectedLead.budgetRange.includes("300k-500k") || selectedLead.budgetRange.includes("1m") || selectedLead.budgetRange.includes("500k-1m") || selectedLead.budgetRange.includes("1M")
                            ? "Over $300k: +20 pts (High Margin)"
                            : selectedLead.budgetRange.includes("100k-300k")
                              ? "$100k - $300k: +15 pts (Medium Build)"
                              : selectedLead.budgetRange.includes("50k-100k")
                                ? "$50k - $100k: +5 pts"
                                : "Less than $50k: -10 pts"
                          }
                        </span>
                      </div>
                      <div className="bg-[#111219] p-2 border border-gray-800 rounded">
                        <span className="text-[#d4af37] block font-bold">3. Plan Readiness:</span>
                        <span className="text-white mt-0.5 block">
                          {selectedLead.hasPlans.toLowerCase().includes("ready") || selectedLead.hasPlans.toLowerCase() === "yes, ready"
                            ? "Plans Ready: +15 pts"
                            : selectedLead.hasPlans.toLowerCase().includes("process") || selectedLead.hasPlans.toLowerCase().includes("design")
                              ? "Design Process: +8 pts"
                              : "No Plans Yet: +0 pts"
                          }
                        </span>
                      </div>
                      <div className="bg-[#111219] p-2 border border-gray-800 rounded">
                        <span className="text-[#d4af37] block font-bold">4. Timeline Urgency:</span>
                        <span className="text-white mt-0.5 block">
                          {selectedLead.timeline.toLowerCase().includes("immediate") || selectedLead.timeline.toLowerCase().includes("now") || selectedLead.timeline.toLowerCase().includes("1-2 months")
                            ? "1-2 Months/Immediate: +15 pts"
                            : selectedLead.timeline.toLowerCase().includes("2-6 months") || selectedLead.timeline.toLowerCase().includes("3 months")
                              ? "2-6 Months: +10 pts"
                              : "Planning / 6+ Months: +2 pts"
                          }
                        </span>
                      </div>
                      <div className="bg-[#111219] p-2 border border-gray-800 rounded">
                        <span className="text-[#d4af37] block font-bold">5. Service Location:</span>
                        <span className="text-white mt-0.5 block">
                          {selectedLead.address.toLowerCase().includes("los angeles") || selectedLead.address.toLowerCase().includes("la") || selectedLead.address.toLowerCase().includes("ca") || selectedLead.address.toLowerCase().includes("california") || selectedLead.address.toLowerCase().includes("santa monica") || selectedLead.address.toLowerCase().includes("west hollywood") || selectedLead.address.toLowerCase().includes("beverly hills") || selectedLead.address.toLowerCase().includes("pasadena") || selectedLead.address.toLowerCase().includes("glendale") || selectedLead.address.toLowerCase().includes("burbank")
                            ? "Southern California Match: +10 pts"
                            : "Out of Service Boundary: -15 pts"
                          }
                        </span>
                      </div>
                      <div className="bg-[#111219] p-2 border border-gray-800 rounded">
                        <span className="text-[#d4af37] block font-bold">6. Scope Completeness:</span>
                        <span className="text-white mt-0.5 block">
                          {selectedLead.description.length > 50
                            ? "Detailed (>50 chars): +10 pts"
                            : selectedLead.description.length > 10
                              ? "Brief (>10 chars): +5 pts"
                              : "Vague (<10 chars): -5 pts"
                          }
                        </span>
                      </div>
                    </div>
                    <p className="text-[9px] text-gray-500 italic mt-1 leading-normal">
                      Note: Final lead scores are mathematically capped between 0 and 100.
                    </p>
                  </div>
                )}
              </div>

              {/* Scope details */}
              <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                <div className="bg-[#090a0f] p-3 border border-gray-800 rounded">
                  <span className="text-gray-500 text-[9px] block">PROJECT TYPE</span>
                  <span className="text-white font-sans font-semibold mt-0.5 block">{selectedLead.projectType}</span>
                </div>
                <div className="bg-[#090a0f] p-3 border border-gray-800 rounded">
                  <span className="text-gray-500 text-[9px] block">BUDGET RANGE</span>
                  <span className="text-white font-sans font-semibold mt-0.5 block">{selectedLead.budgetRange}</span>
                </div>
                <div className="bg-[#090a0f] p-3 border border-gray-800 rounded">
                  <span className="text-gray-500 text-[9px] block">TIMELINE</span>
                  <span className="text-white font-sans font-semibold mt-0.5 block">{selectedLead.timeline}</span>
                </div>
                <div className="bg-[#090a0f] p-3 border border-gray-800 rounded">
                  <span className="text-gray-500 text-[9px] block">PERMIT STATUS</span>
                  <span className="text-white font-sans font-semibold mt-0.5 block">{selectedLead.permitStatus}</span>
                </div>
              </div>

              {/* Address & description */}
              <div className="space-y-3 text-xs">
                <div className="flex gap-2 items-start font-mono">
                  <MapPin className="w-4 h-4 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-gray-500 text-[9px] block uppercase">PROJECT ADDRESS</span>
                    <span className="text-white font-sans">{selectedLead.address}</span>
                  </div>
                </div>

                <div className="bg-[#090a0f] p-4 border border-gray-800 rounded">
                  <span className="text-[10px] uppercase font-bold text-gray-500 font-mono tracking-widest block mb-1">Raw Client Description</span>
                  <p className="text-gray-300 leading-relaxed font-sans">{selectedLead.description}</p>
                </div>
              </div>

              {/* Uploaded plans */}
              {selectedLead.uploadedFiles && selectedLead.uploadedFiles.length > 0 && (
                <div className="space-y-1.5 text-xs text-left">
                  <span className="text-[10px] uppercase font-bold text-gray-500 font-mono tracking-widest block">Client Files</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedLead.uploadedFiles.map((name, i) => (
                      <span key={i} className="bg-[#090a0f] border border-gray-800 px-3 py-1.5 rounded text-[10px] font-mono text-gray-300 flex items-center gap-1.5">
                        <FileCheck2 className="w-3.5 h-3.5 text-[#d4af37]" />
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Editable AI Summary & Notes */}
              <div className="space-y-4 border-t border-gray-850 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase font-bold text-[#d4af37] font-mono tracking-widest flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5 text-[#d4af37]" /> AI Generated Summary & Notes
                  </span>
                  <button 
                    onClick={handleSaveNotesAndSummary}
                    className="px-3 py-1 bg-[#d4af37]/10 hover:bg-[#d4af37] border border-[#d4af37]/30 hover:border-[#d4af37] text-[#d4af37] hover:text-[#090a0f] text-[10px] font-bold uppercase tracking-wider transition"
                  >
                    Save Edits
                  </button>
                </div>

                <div className="flex flex-col gap-3 text-xs">
                  <div className="flex flex-col gap-1">
                    <label className="text-gray-500 text-[9px] uppercase font-mono">AI Summary</label>
                    <textarea
                      value={editingSummary}
                      onChange={(e) => setEditingSummary(e.target.value)}
                      rows={2}
                      className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2 rounded text-xs text-gray-300 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-gray-500 text-[9px] uppercase font-mono">Office Management Notes</label>
                    <textarea
                      value={editingNotes}
                      onChange={(e) => setEditingNotes(e.target.value)}
                      rows={2}
                      placeholder="Add office details, consultation scheduling times..."
                      className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2 rounded text-xs text-gray-300 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Follow-up email draft */}
              {selectedLead.followUpEmail && (
                <div className="border-t border-gray-850 pt-4 flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[10px] uppercase font-bold text-gray-500 font-mono tracking-widest">Follow-Up Email Draft</span>
                    
                    <button
                      onClick={() => copyToClipboard(selectedLead.followUpEmail, 1)}
                      className="text-[#d4af37] hover:underline font-mono text-[10px] uppercase font-bold"
                    >
                      {copiedIndex === 1 ? "Copied!" : "Copy Email text"}
                    </button>
                  </div>
                  
                  <pre className="text-[10px] leading-relaxed text-gray-400 bg-[#090a0f] p-4 border border-gray-800 rounded whitespace-pre-wrap font-sans">
                    {selectedLead.followUpEmail}
                  </pre>
                </div>
              )}

            </div>
          ) : (
            <div className="h-full border border-gray-800 bg-[#090a0f]/60 rounded-lg p-12 flex flex-col items-center justify-center text-center text-gray-500">
              <Cpu className="w-10 h-10 text-gray-600 mb-3 animate-pulse" />
              <span className="text-xs uppercase font-bold tracking-widest block">No Lead Selected</span>
              <p className="text-[11px] max-w-xs mt-2">
                Click on any client card in the pipeline on the left to load their AI records.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
