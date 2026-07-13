import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Division Construction | Luxury Contractor & AI Automation - Los Angeles",
  description: "Licensed general contractor in Los Angeles offering home remodels, additions, ADUs, and project management. Powered by Lead-AI.us automation.",
  keywords: [
    "Los Angeles general contractor",
    "Los Angeles home remodeling",
    "ADU contractor Los Angeles",
    "Home addition contractor Los Angeles",
    "Kitchen remodel Los Angeles",
    "Bathroom remodel Los Angeles",
    "Construction project management Los Angeles",
    "Licensed general contractor California",
    "Remodel and addition contractor",
    "AI-powered construction project intake"
  ],
  authors: [{ name: "Division Construction" }],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Division Construction | Luxury Contractor & AI Automation - Los Angeles",
    description: "Licensed general contractor in Los Angeles offering home remodels, additions, ADUs, and project management. Powered by Lead-AI.us automation.",
    url: "https://division-construction.vercel.app",
    siteName: "Division Construction",
    images: [
      {
        url: "https://division-construction.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Division Construction | Luxury Contractor & AI Automation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Division Construction | Luxury Contractor & AI Automation - Los Angeles",
    description: "Licensed general contractor in Los Angeles offering home remodels, additions, ADUs, and project management. Powered by Lead-AI.us automation.",
    images: ["https://division-construction.vercel.app/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} scroll-smooth dark`}>
      <body className="font-sans bg-[#090a0f] text-gray-200 min-h-screen flex flex-col antialiased selection:bg-[#d4af37]/30 selection:text-white">
        
        {/* Top Trust Bar / Contact */}
        <div className="bg-[#111219] border-b border-[#d4af37]/10 py-2 px-4 sm:px-6 lg:px-8 text-xs text-gray-400">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <span>Licensed CA Contractor: <strong className="text-[#d4af37]">#1093678</strong></span>
              <span className="hidden sm:inline text-gray-600">|</span>
              <span>Service Area: <strong className="text-gray-200">Los Angeles / Southern California</strong></span>
            </div>
            <div className="flex gap-4 items-center">
              <span>Phone: <a href="tel:3236409149" className="text-[#d4af37] hover:underline font-semibold font-mono">(323) 640-9149</a></span>
              <span className="hidden sm:inline text-gray-600">|</span>
              <a href="https://www.instagram.com/division_construction_la/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition duration-200 flex items-center gap-1">
                <svg className="w-3.5 h-3.5 text-[#d4af37]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                Instagram
              </a>
              <span className="hidden sm:inline text-gray-600">|</span>
              <Link href="/admin" className="text-xs text-gray-400 hover:text-white transition duration-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></span>
                Admin Portal
              </Link>
            </div>
          </div>
        </div>

        {/* Premium Header */}
        <header className="sticky top-0 z-50 glass-panel border-x-0 border-t-0 border-b border-[#d4af37]/10 bg-[#090a0f]/85 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
            
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative w-9 h-9 border border-[#d4af37] flex items-center justify-center font-bold text-lg text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#090a0f] transition-all duration-300">
                D
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#d4af37]"></span>
                <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#d4af37]"></span>
              </div>
              <div className="flex flex-col">
                <span className="font-outfit font-extrabold tracking-widest text-lg text-white leading-none">
                  DIVISION
                </span>
                <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#d4af37] font-semibold mt-0.5 leading-none">
                  CONSTRUCTION
                </span>
              </div>
            </Link>

            {/* Navigation links */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-300">
              <Link href="/" className="hover:text-[#d4af37] transition duration-200">Home</Link>
              <Link href="/about" className="hover:text-[#d4af37] transition duration-200">About</Link>
              <Link href="/services" className="hover:text-[#d4af37] transition duration-200">Services</Link>
              <Link href="/process" className="hover:text-[#d4af37] transition duration-200">Our Process</Link>
              <Link href="/projects" className="hover:text-[#d4af37] transition duration-200">Case Studies</Link>
              <Link href="/automation-demo" className="hover:text-[#d4af37] transition duration-200 flex items-center gap-1">
                AI Automation
                <span className="bg-[#d4af37]/10 text-[#d4af37] text-[9px] px-1.5 py-0.5 rounded font-extrabold border border-[#d4af37]/20 uppercase">
                  Demo
                </span>
              </Link>
              <Link href="/contact" className="hover:text-[#d4af37] transition duration-200">Contact</Link>
            </nav>

            {/* CTA Action Buttons */}
            <div className="flex items-center gap-3">
              <Link
                href="/intake"
                className="relative hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs uppercase tracking-wider font-bold text-[#090a0f] bg-[#d4af37] hover:bg-white hover:text-[#090a0f] transition-all duration-300 group overflow-hidden border border-[#d4af37]"
              >
                <span className="relative z-10">Start Project Intake</span>
                <div className="absolute inset-0 w-0 bg-white group-hover:w-full transition-all duration-300 z-0"></div>
              </Link>
              
              {/* Mobile Drawer Trigger (We will style it inline or link directly) */}
              <Link
                href="/intake"
                className="sm:hidden flex items-center justify-center w-10 h-10 border border-[#d4af37]/30 text-[#d4af37] hover:border-[#d4af37] transition"
                title="Request Consultation"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow flex flex-col relative z-10">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-[#0b0c13] border-t border-[#d4af37]/10 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            {/* Col 1: About */}
            <div className="md:col-span-1.5 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 border border-[#d4af37] flex items-center justify-center font-bold text-sm text-[#d4af37]">
                  D
                </div>
                <span className="font-outfit font-extrabold tracking-widest text-base text-white">
                  DIVISION CONSTRUCTION
                </span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
                Luxury residential additions, remodels, ADUs, and full construction project management in Los Angeles. Providing high-end execution backed by smart AI client communication.
              </p>
              <div className="mt-2 text-xs text-gray-500">
                CA License: <strong className="text-gray-300 font-mono">1093678</strong>
              </div>
            </div>

            {/* Col 2: Services */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-bold mb-4">Core Services</h4>
              <ul className="text-sm text-gray-400 space-y-2">
                <li><Link href="/services" className="hover:text-white">Full House Remodeling</Link></li>
                <li><Link href="/services" className="hover:text-white">Home Additions</Link></li>
                <li><Link href="/services" className="hover:text-white">ADU & JADU Construction</Link></li>
                <li><Link href="/services" className="hover:text-white">Kitchen & Bath Luxury Renovations</Link></li>
                <li><Link href="/services" className="hover:text-white">Permits & Design Coordination</Link></li>
              </ul>
            </div>

            {/* Col 3: Company */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-bold mb-4">Information</h4>
              <ul className="text-sm text-gray-400 space-y-2">
                <li><Link href="/about" className="hover:text-white">Company Story</Link></li>
                <li><Link href="/process" className="hover:text-white">Construction Process</Link></li>
                <li><Link href="/projects" className="hover:text-white">3229 La Clede Case Study</Link></li>
                <li><Link href="/automation-demo" className="hover:text-white">Lead-AI.us Automation</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact & File Upload</Link></li>
              </ul>
            </div>

            {/* Col 4: Contact */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-bold mb-4">Office</h4>
              <p className="text-sm text-gray-400 mb-2">
                Los Angeles, CA
              </p>
              <p className="text-sm text-gray-400 mb-2 font-mono">
                Phone: <a href="tel:3236409149" className="hover:text-[#d4af37] text-white">(323) 640-9149</a>
              </p>
              <p className="text-sm text-gray-400 mb-4 break-words">
                Email: <a href="mailto:division.construction.la@gmail.com" className="hover:text-[#d4af37] text-white">division.construction.la@gmail.com</a>
              </p>
              <a 
                href="https://www.instagram.com/division_construction_la/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 text-xs text-[#d4af37] hover:underline"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                @division_construction_la
              </a>
            </div>
          </div>

          {/* Under footer */}
          <div className="max-w-7xl mx-auto border-t border-[#d4af37]/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>© {new Date().getFullYear()} Division Construction. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="https://lead-ai.us" target="_blank" rel="noopener noreferrer" className="hover:text-white transition duration-200">
                Lead-AI.us Automation System
              </a>
            </div>
          </div>
        </footer>

        {/* Mobile Sticky CTA Button */}
        <div className="fixed bottom-0 inset-x-0 z-40 bg-[#090a0f]/90 backdrop-blur-md border-t border-[#d4af37]/20 p-3 sm:hidden flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 uppercase tracking-widest leading-none">Call Now</span>
            <a href="tel:3236409149" className="text-sm font-bold font-mono text-white mt-1">(323) 640-9149</a>
          </div>
          <Link
            href="/intake"
            className="px-6 py-2 bg-[#d4af37] text-[#090a0f] text-xs uppercase tracking-wider font-extrabold rounded-none font-outfit border border-[#d4af37]"
          >
            Request consultation
          </Link>
        </div>

      </body>
    </html>
  );
}
