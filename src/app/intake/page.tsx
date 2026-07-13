"use client";

import { useState } from "react";
import { 
  Cpu, 
  UploadCloud, 
  CheckCircle, 
  Mail, 
  Phone, 
  User, 
  MapPin, 
  TrendingUp, 
  AlertTriangle,
  ArrowRight,
  ClipboardList
} from "lucide-react";
import Link from "next/link";
import { saveLead } from "@/lib/firebase";

interface IntakeAIResult {
  id: string;
  score: number;
  urgency: 'Low' | 'Medium' | 'High';
  category: 'New' | 'Reviewed' | 'Consultation Scheduled' | 'Estimate Needed' | 'Proposal Sent' | 'Follow-Up' | 'Converted' | 'Closed';
  summary: string;
  suggestedAction: string;
  followUpEmail: string;
}

export default function Intake() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    projectType: "Full House Remodeling",
    budgetRange: "$300k - $500k",
    timeline: "1-2 months",
    permitStatus: "No, need permit support",
    hasPlans: "No plans yet",
    description: "",
    bestTime: "Afternoon",
    contactMethod: "Email"
  });

  const [files, setFiles] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [aiResult, setAiResult] = useState<IntakeAIResult | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploading(true);
      // Simulate file upload progress
      setTimeout(() => {
        const fileNames = Array.from(e.target.files!).map(f => f.name);
        setFiles(prev => [...prev, ...fileNames]);
        setUploading(false);
      }, 1500);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const record = await saveLead({
        ...formData,
        uploadedFiles: files
      });

      // Show AI results directly to client to display the Lead-AI capability
      setTimeout(() => {
        setAiResult({
          score: record.leadScore,
          urgency: record.urgency,
          category: record.status,
          summary: record.aiSummary,
          suggestedAction: record.suggestedAction,
          followUpEmail: record.followUpEmail,
          id: record.id
        });
        setSubmitting(false);
      }, 2000);
    } catch (err) {
      console.error(err);
      setSubmitting(false);
    }
  };

  return (
    <div className="blueprint-grid min-h-screen py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-at-t from-[#d4af37]/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold">Automation Platform</span>
        <h1 className="font-outfit text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
          AI Project Intake Coordinator
        </h1>
        <div className="w-16 h-1 bg-[#d4af37] my-2"></div>
        <p className="text-sm text-gray-400">
          Powered by Lead-AI.us automation. Enter your project specs to generate an immediate scope feasibility score.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* LEFT COLUMN: THE FORM (OR THE AI SCREEN IF SUBMITTED) */}
        <div className="lg:col-span-8">
          
          {!aiResult ? (
            <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-lg border border-[#d4af37]/20 flex flex-col gap-6 text-left bg-[#111219]/60">
              <h2 className="font-outfit text-xl font-bold text-white uppercase tracking-wider border-b border-gray-800 pb-3 flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-[#d4af37]" />
                Project Intake Specifications
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <input 
                      type="text" 
                      name="name" 
                      required 
                      value={formData.name} 
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none rounded transition"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      value={formData.email} 
                      onChange={handleInputChange}
                      placeholder="e.g. john@example.com"
                      className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none rounded transition"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <input 
                      type="tel" 
                      name="phone" 
                      required 
                      value={formData.phone} 
                      onChange={handleInputChange}
                      placeholder="e.g. (323) 555-0100"
                      className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none rounded transition"
                    />
                  </div>
                </div>

                {/* Address */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Project Address *</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <input 
                      type="text" 
                      name="address" 
                      required 
                      value={formData.address} 
                      onChange={handleInputChange}
                      placeholder="e.g. 3229 La Clede Ave, Los Angeles, CA"
                      className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none rounded transition"
                    />
                  </div>
                </div>

                {/* Project Type */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Project Type</label>
                  <select 
                    name="projectType" 
                    value={formData.projectType} 
                    onChange={handleInputChange}
                    className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2.5 text-sm text-white focus:outline-none rounded transition"
                  >
                    <option>Full House Remodeling</option>
                    <option>Home Additions</option>
                    <option>ADU / JADU Construction</option>
                    <option>Kitchen Remodeling</option>
                    <option>Bathroom Remodeling</option>
                    <option>Structural Retrofit</option>
                    <option>Permit & Design Coordination</option>
                    <option>Other / Custom build</option>
                  </select>
                </div>

                {/* Budget */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Estimated Budget Range</label>
                  <select 
                    name="budgetRange" 
                    value={formData.budgetRange} 
                    onChange={handleInputChange}
                    className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2.5 text-sm text-white focus:outline-none rounded transition"
                  >
                    <option>Less than $50k</option>
                    <option>$50k - $100k</option>
                    <option>$100k - $300k</option>
                    <option>$300k - $500k</option>
                    <option>$500k - $1M</option>
                    <option>$1M+</option>
                  </select>
                </div>

                {/* Timeline */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Desired Timeline</label>
                  <select 
                    name="timeline" 
                    value={formData.timeline} 
                    onChange={handleInputChange}
                    className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2.5 text-sm text-white focus:outline-none rounded transition"
                  >
                    <option>Immediate / Now</option>
                    <option>1-2 months</option>
                    <option>2-6 months</option>
                    <option>Planning / 6+ months</option>
                  </select>
                </div>

                {/* Do you have plans */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Do you have plans?</label>
                  <select 
                    name="hasPlans" 
                    value={formData.hasPlans} 
                    onChange={handleInputChange}
                    className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2.5 text-sm text-white focus:outline-none rounded transition"
                  >
                    <option>Yes, ready</option>
                    <option>In process / design</option>
                    <option>No plans yet</option>
                  </select>
                </div>

                {/* Permit Status */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Permit Status</label>
                  <select 
                    name="permitStatus" 
                    value={formData.permitStatus} 
                    onChange={handleInputChange}
                    className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2.5 text-sm text-white focus:outline-none rounded transition"
                  >
                    <option>Yes, permits approved</option>
                    <option>In plan check</option>
                    <option>No, need permit support</option>
                  </select>
                </div>

                {/* Contact Prefs */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Preferred Contact Method</label>
                  <select 
                    name="contactMethod" 
                    value={formData.contactMethod} 
                    onChange={handleInputChange}
                    className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2.5 text-sm text-white focus:outline-none rounded transition"
                  >
                    <option>Email</option>
                    <option>Phone</option>
                    <option>Text</option>
                  </select>
                </div>

                {/* Best Time */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Best Time to Contact</label>
                  <select 
                    name="bestTime" 
                    value={formData.bestTime} 
                    onChange={handleInputChange}
                    className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2.5 text-sm text-white focus:outline-none rounded transition"
                  >
                    <option>Morning</option>
                    <option>Afternoon</option>
                    <option>Evening</option>
                    <option>Anytime</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">Project Description *</label>
                <textarea 
                  name="description" 
                  required 
                  rows={4}
                  value={formData.description} 
                  onChange={handleInputChange}
                  placeholder="Tell us about the project: e.g. adding a rear ADU suite, framing requirements, plumbing overhaul, finishes preference..."
                  className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-3 text-sm text-white focus:outline-none rounded transition"
                ></textarea>
              </div>

              {/* File Upload Simulator */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase font-bold text-gray-400">Upload Plans, Photos, or PDFs</label>
                <div className="border border-dashed border-gray-800 hover:border-[#d4af37]/40 rounded-lg p-6 bg-[#090a0f]/60 text-center relative cursor-pointer group transition">
                  <input 
                    type="file" 
                    multiple 
                    onChange={handleFileUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <UploadCloud className="w-8 h-8 text-gray-500 group-hover:text-[#d4af37] mx-auto mb-2 transition" />
                  <span className="text-xs text-gray-300 block font-semibold">Click or drag files here to upload</span>
                  <span className="text-[10px] text-gray-500 block mt-1">Accepts PDF, CAD, PNG, JPG (Max 25MB total)</span>
                </div>

                {uploading && (
                  <div className="flex items-center gap-2 text-xs text-[#d4af37] mt-1 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-ping"></span>
                    Uploading files to storage...
                  </div>
                )}

                {files.length > 0 && (
                  <div className="mt-2 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-gray-500">Uploaded Files:</span>
                    {files.map((name, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-[#090a0f] px-3 py-1.5 border border-gray-800 text-xs text-gray-300 rounded font-mono">
                        <span>{name}</span>
                        <button type="button" onClick={() => setFiles(f => f.filter((_, i) => i !== idx))} className="text-red-400 hover:underline">Remove</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Form submit button */}
              <button
                type="submit"
                disabled={submitting}
                className="mt-4 py-4 bg-[#d4af37] hover:bg-white text-[#090a0f] font-bold text-xs uppercase tracking-wider transition-all duration-300 border border-[#d4af37] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Cpu className="w-4 h-4 animate-spin" />
                    Analyzing Scope parameters...
                  </>
                ) : (
                  <>
                    Start Your Project With AI-Powered Intake
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            // AUTOMATION RESULT PREVIEW (Shown on Submit success)
            <div className="glass-panel p-8 rounded-lg border border-emerald-500/30 flex flex-col gap-6 text-left bg-[#111219]/90 relative overflow-hidden animate-[fadeIn_0.5s_ease-out]">
              
              {/* Top celebration indicator */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-[#d4af37] to-emerald-500"></div>

              <div className="flex justify-between items-start gap-4 border-b border-gray-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                    <CheckCircle className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h2 className="font-outfit text-xl font-bold text-white uppercase tracking-wider">
                      Intake Successfully Automated
                    </h2>
                    <span className="text-[10px] font-mono text-gray-500 uppercase">LEAD ID: {aiResult.id}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5 font-mono">
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] px-2 py-0.5 rounded font-bold uppercase">
                    Urgency: {aiResult.urgency}
                  </span>
                  <span className="text-xs text-gray-400">Score: <strong className="text-white">{aiResult.score}/100</strong></span>
                </div>
              </div>

              {/* AI Details panels */}
              <div className="space-y-4">
                
                {/* 1. Client Summary */}
                <div className="bg-[#090a0f] p-4 border border-gray-800 rounded">
                  <span className="text-[10px] uppercase font-bold text-[#d4af37] tracking-widest font-mono block mb-1">
                    AI Client Summary
                  </span>
                  <p className="text-xs text-gray-200 leading-relaxed font-sans">
                    {aiResult.summary}
                  </p>
                </div>

                {/* 2. Suggested action */}
                <div className="bg-[#090a0f] p-4 border border-gray-800 rounded">
                  <span className="text-[10px] uppercase font-bold text-gray-500 tracking-widest font-mono block mb-1">
                    Suggested Next Action
                  </span>
                  <p className="text-xs text-emerald-400 leading-normal font-sans">
                    {aiResult.suggestedAction}
                  </p>
                </div>

                {/* 3. Follow-up draft */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] uppercase font-bold text-gray-500 tracking-widest font-mono">
                      Lead-AI.us Follow-Up Draft
                    </span>
                    <span className="text-[9px] text-[#d4af37] font-mono font-bold uppercase">Auto-Generated</span>
                  </div>
                  <pre className="text-[10px] text-gray-400 bg-[#090a0f] p-4 border border-gray-800 rounded leading-relaxed whitespace-pre-wrap font-sans">
                    {aiResult.followUpEmail}
                  </pre>
                </div>

              </div>

              <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                <span className="text-[11px] text-gray-400 font-sans">
                  The admin portal has logged this card. Our scheduling coordinator will call you.
                </span>
                
                <div className="flex gap-3">
                  <button 
                    onClick={() => setAiResult(null)}
                    className="px-4 py-2 border border-gray-800 text-gray-400 hover:text-white text-[10px] font-bold uppercase tracking-wider transition bg-[#090a0f]"
                  >
                    Submit Another
                  </button>
                  <Link 
                    href="/admin" 
                    className="px-4 py-2 bg-[#d4af37] text-[#090a0f] text-[10px] font-bold uppercase tracking-wider transition border border-[#d4af37] hover:bg-white hover:text-[#090a0f]"
                  >
                    Check Admin Dashboard
                  </Link>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* RIGHT COLUMN: LEAD-AI EXPLANATORY CARD */}
        <div className="lg:col-span-4 flex flex-col gap-6 text-left">
          
          <div className="glass-panel p-6 rounded-lg border border-gray-800">
            <h3 className="font-outfit text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-[#d4af37]" />
              Lead-AI.us Integration
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              This intake module is actively synced with Lead-AI.us cloud systems. When you submit your project parameters, the platform:
            </p>
            
            <ul className="text-xs text-gray-400 space-y-3">
              <li className="flex gap-2.5 items-start">
                <span className="w-4 h-4 rounded-full bg-[#d4af37]/15 text-[#d4af37] font-mono text-[9px] flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
                <span><strong>Analyzes Budget & Spans:</strong> Compares your requirements with typical Los Angeles cost records.</span>
              </li>
              <li className="flex gap-2.5 items-start">
                <span className="w-4 h-4 rounded-full bg-[#d4af37]/15 text-[#d4af37] font-mono text-[9px] flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
                <span><strong>Generates Feasibility Score:</strong> Estimates priority class based on plan ready status.</span>
              </li>
              <li className="flex gap-2.5 items-start">
                <span className="w-4 h-4 rounded-full bg-[#d4af37]/15 text-[#d4af37] font-mono text-[9px] flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
                <span><strong>Drafts Client Emails:</strong> Saves the office team hours of manual copywriting post-consultation.</span>
              </li>
            </ul>
          </div>

          <div className="glass-panel p-6 rounded-lg border border-gray-800">
            <span className="text-[10px] uppercase font-bold text-[#d4af37] font-mono block">Direct Access</span>
            <strong className="text-white text-xs block mt-1 uppercase">Prefer Traditional Consultation?</strong>
            <p className="text-xs text-gray-400 mt-2">
              If you do not want to use the AI tool, contact our office directly:
            </p>
            <div className="mt-3 space-y-1.5 text-xs font-mono text-gray-300">
              <div className="flex gap-1.5 items-center">
                <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                <a href="tel:3236409149" className="hover:underline">(323) 640-9149</a>
              </div>
              <div className="flex gap-1.5 items-center">
                <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
                <a href="mailto:division.construction.la@gmail.com" className="hover:underline break-all">division.construction.la@gmail.com</a>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
