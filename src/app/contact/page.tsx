"use client";

import { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  UploadCloud, 
  Clock, 
  CheckCircle,
  FileCheck2,
  Workflow
} from "lucide-react";
import Link from "next/link";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Full House Remodeling",
    message: ""
  });

  const [files, setFiles] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploading(true);
      setTimeout(() => {
        const fileNames = Array.from(e.target.files!).map(f => f.name);
        setFiles(prev => [...prev, ...fileNames]);
        setUploading(false);
      }, 1200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "Full House Remodeling",
        message: ""
      });
      setFiles([]);
    }, 4000);
  };

  return (
    <div className="blueprint-grid min-h-screen py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-at-t from-[#d4af37]/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold">Get In Touch</span>
        <h1 className="font-outfit text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
          Contact Our Office
        </h1>
        <div className="w-16 h-1 bg-[#d4af37] my-2"></div>
        <p className="text-sm text-gray-400">
          Reach out for project consultations, estimation queries, and subcontractor coordination.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Col: Contact Info & Map */}
        <div className="lg:col-span-5 flex flex-col gap-8 text-left">
          
          <div className="glass-panel p-8 rounded-lg border border-gray-800 flex flex-col gap-6">
            <h3 className="font-outfit text-lg font-bold text-white uppercase tracking-wide border-b border-gray-800 pb-3">
              Office Details
            </h3>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 border border-[#d4af37]/30 flex items-center justify-center bg-[#090a0f] rounded">
                  <Phone className="w-4 h-4 text-[#d4af37]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 font-mono block">Direct Call</span>
                  <a href="tel:3236409149" className="text-sm font-bold text-white font-mono hover:underline">
                    (323) 640-9149
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 border border-[#d4af37]/30 flex items-center justify-center bg-[#090a0f] rounded">
                  <Mail className="w-4 h-4 text-[#d4af37]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 font-mono block">Email Inbox</span>
                  <a href="mailto:division.construction.la@gmail.com" className="text-sm font-bold text-white font-mono hover:underline break-all">
                    division.construction.la@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 border border-[#d4af37]/30 flex items-center justify-center bg-[#090a0f] rounded">
                  <MapPin className="w-4 h-4 text-[#d4af37]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 font-mono block">Service Area</span>
                  <span className="text-xs text-gray-300">
                    Los Angeles & Southern California
                  </span>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 border border-[#d4af37]/30 flex items-center justify-center bg-[#090a0f] rounded">
                  <Clock className="w-4 h-4 text-[#d4af37]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 font-mono block">Hours</span>
                  <span className="text-xs text-gray-300">
                    Mon - Fri: 8:00 AM - 6:00 PM
                  </span>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 border border-[#d4af37]/30 flex items-center justify-center bg-[#090a0f] rounded">
                  <svg className="w-4 h-4 text-[#d4af37]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 font-mono block">Instagram</span>
                  <a href="https://www.instagram.com/division_construction_la/" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-white font-mono hover:underline">
                    @division_construction_la
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-4 mt-2">
              <Link 
                href="/intake" 
                className="text-xs text-[#d4af37] hover:underline font-bold uppercase tracking-wider flex items-center gap-1.5"
              >
                <Workflow className="w-3.5 h-3.5" />
                Go to AI Project Intake form instead &rarr;
              </Link>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="glass-panel h-64 rounded-lg overflow-hidden border border-gray-800 relative bg-[#090a0f] flex items-center justify-center">
            
            {/* SVG stylized map of Los Angeles county outline */}
            <svg className="w-full h-full text-[#d4af37]/10 p-8" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M10 20 L25 15 L40 30 L50 25 L80 40 L90 70 L70 85 L35 75 L15 50 Z" />
              {/* Highlight points */}
              <circle cx="40" cy="30" r="3" fill="#d4af37" className="animate-ping" />
              <circle cx="40" cy="30" r="2.5" fill="#d4af37" />
              <text x="44" y="32" fill="#fff" fontSize="5" fontFamily="sans-serif" className="font-bold">SILVER LAKE / LOS ANGELES</text>
              <circle cx="65" cy="55" r="2" fill="white" />
              <text x="69" y="57" fill="gray" fontSize="4" fontFamily="sans-serif">Pasadena</text>
              <circle cx="25" cy="50" r="2" fill="white" />
              <text x="29" y="52" fill="gray" fontSize="4" fontFamily="sans-serif">Santa Monica</text>
            </svg>
            
            <div className="absolute bottom-4 left-4 bg-[#111219]/90 border border-gray-700 px-3 py-1.5 rounded text-[10px] text-gray-300 font-mono">
              ACTIVE SERVICE COVERAGE
            </div>
          </div>

        </div>

        {/* Right Col: Standard Contact Form */}
        <div className="lg:col-span-7">
          
          <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-lg border border-[#d4af37]/10 bg-[#111219]/60 flex flex-col gap-6 text-left">
            <h3 className="font-outfit text-lg font-bold text-white uppercase tracking-wide border-b border-gray-800 pb-3">
              Consultation Inquiry
            </h3>

            {success && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 text-xs text-emerald-400 rounded flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                Message successfully transmitted to office coordinators. We will reply shortly.
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">Your Name *</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  value={formData.name} 
                  onChange={handleInputChange}
                  className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2.5 text-xs text-white focus:outline-none rounded transition"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">Email Address *</label>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  value={formData.email} 
                  onChange={handleInputChange}
                  className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2.5 text-xs text-white focus:outline-none rounded transition"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">Phone Number *</label>
                <input 
                  type="tel" 
                  name="phone" 
                  required 
                  value={formData.phone} 
                  onChange={handleInputChange}
                  className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2.5 text-xs text-white focus:outline-none rounded transition"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">Project Category</label>
                <select 
                  name="projectType" 
                  value={formData.projectType} 
                  onChange={handleInputChange}
                  className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-2.5 text-xs text-white focus:outline-none rounded transition"
                >
                  <option>Full House Remodeling</option>
                  <option>Home Additions</option>
                  <option>ADU / JADU Construction</option>
                  <option>Kitchen Remodeling</option>
                  <option>Bathroom Remodeling</option>
                  <option>Structural Retrofit</option>
                  <option>Other / Details in message</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Detailed Message *</label>
              <textarea 
                name="message" 
                required 
                rows={5}
                value={formData.message} 
                onChange={handleInputChange}
                placeholder="Describe your design plans, address parameters, structural targets, or materials allowances..."
                className="w-full bg-[#090a0f] border border-gray-800 focus:border-[#d4af37] p-3 text-xs text-white focus:outline-none rounded transition"
              ></textarea>
            </div>

            {/* File upload connector */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold text-gray-500">Attach files (drawings, layouts)</label>
              
              <div className="relative border border-dashed border-gray-800 rounded p-4 bg-[#090a0f] hover:border-gray-700 transition flex items-center justify-center gap-2 cursor-pointer">
                <input 
                  type="file" 
                  multiple 
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <UploadCloud className="w-4 h-4 text-gray-400" />
                <span className="text-xs text-gray-400">Upload documents or photos</span>
              </div>

              {uploading && (
                <span className="text-[10px] font-mono text-[#d4af37] animate-pulse">Syncing files...</span>
              )}

              {files.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-1">
                  {files.map((name, idx) => (
                    <span key={idx} className="bg-gray-900 border border-gray-800 px-2.5 py-1 text-[10px] text-gray-300 font-mono rounded flex items-center gap-1">
                      <FileCheck2 className="w-3 h-3 text-[#d4af37]" />
                      {name}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="py-4 bg-[#d4af37] hover:bg-white text-[#090a0f] text-xs uppercase tracking-wider font-bold transition duration-300 border border-[#d4af37] cursor-pointer"
            >
              Send Office Consultation Message
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
