"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Menu, X, Hand, ArrowUpRight } from "lucide-react";

// --- DATA ---
const featuresGridItems = [
  { title: "Sign → Text", desc: "Real-time camera gesture recognition to text.", href: "/translator?mode=gesture", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=400&auto=format&fit=crop" },
  { title: "Text → Sign", desc: "Translate text and sentences to sign animations.", href: "/translator?mode=spelling", img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=400&auto=format&fit=crop" },
];

const techImpactListItems = [
  { label: "Technology Stack", href: "/#how-it-works" },
  { label: "Social Impact", href: "/#impact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownStyle, setDropdownStyle] = useState<{ left: number; width: number } | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const clearTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleSpanMouseEnter = (label: string, e: React.MouseEvent<HTMLSpanElement>) => {
    clearTimer(); // Cancel any pending close
    setActive(label);
    if (!navRef.current) return;
    
    const navRect = navRef.current.getBoundingClientRect();
    const targetRect = e.currentTarget.getBoundingClientRect();
    
    const targetWidth = label === "Features" ? 900 : 224;
    const centerPoint = targetRect.left - navRect.left + (targetRect.width / 2);
    
    setDropdownStyle({ left: centerPoint, width: targetWidth });
  };

  const handleSpanMouseLeave = () => {
    clearTimer();
    // If you move sideways or to empty space, this 120ms timer fires and closes it.
    // But if you move DOWN into the dropdown, the dropdown's onMouseEnter cancels this.
    timeoutRef.current = setTimeout(() => {
      setActive(null);
      setDropdownStyle(null);
    }, 120);
  };

  const handleDropdownMouseEnter = () => {
    clearTimer(); // You moved down from text into the dropdown -> keep it open!
  };

  const handleDropdownMouseLeave = () => {
    clearTimer();
    setActive(null);
    setDropdownStyle(null);
  };

  return (
    <div className="sticky top-0 z-50 w-full">
      
      <div 
        ref={navRef} 
        className="relative w-[90%] max-w-[1280px] mx-auto"
        onMouseLeave={() => {
          clearTimer();
          setActive(null);
          setDropdownStyle(null);
        }}
      >
        
        {/* NAV BAR (Rounded Pill) */}
        <nav
          className={`relative flex items-center justify-between h-[76px] px-6 rounded-[18px] border transition-all duration-500 ${
            scrolled 
              ? "bg-white/95 border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl" 
              : "bg-white/70 border-white/20 backdrop-blur-xl shadow-none"
          }`}
        >
          <Link href="/" className="flex items-center gap-2 text-[#111111] font-bold text-[22px]">
            <Hand className="w-5 h-5 text-[#16A34A]" strokeWidth={2.5} />
            SignSpeak
          </Link>

          <div className="hidden md:flex items-center gap-1 ml-auto">
            
            <div className="relative">
              <span 
                onMouseEnter={(e) => handleSpanMouseEnter("Features", e)}
                onMouseLeave={handleSpanMouseLeave}
                className={`block px-4 py-2 text-[15px] font-medium transition-colors duration-200 rounded-lg cursor-pointer ${active === "Features" ? "text-[#111111]" : "text-[#6B7280] hover:text-[#111111]"}`}
              >Features</span>
            </div>

            <div className="relative">
              <span 
                onMouseEnter={(e) => handleSpanMouseEnter("Tech & Impact", e)}
                onMouseLeave={handleSpanMouseLeave}
                className={`block px-4 py-2 text-[15px] font-medium transition-colors duration-200 rounded-lg cursor-pointer ${active === "Tech & Impact" ? "text-[#111111]" : "text-[#6B7280] hover:text-[#111111]"}`}
              >Tech & Impact</span>
            </div>

            <div className="border-r border-gray-200 h-6 mx-2"></div>

            <Link href="/about" onMouseEnter={() => { clearTimer(); setActive(null); setDropdownStyle(null); }} className="px-4 py-2 text-[15px] font-medium text-[#6B7280] hover:text-[#111111] transition-colors duration-200 rounded-lg">
              About
            </Link>
            <Link href="/contact" onMouseEnter={() => { clearTimer(); setActive(null); setDropdownStyle(null); }} className="px-4 py-2 text-[15px] font-medium text-[#6B7280] hover:text-[#111111] transition-colors duration-200 rounded-lg">
              Contact
            </Link>

            <Link href="/translator" className="ml-3 px-4 py-2.5 text-[14px] font-bold text-white bg-green-600 hover:bg-green-700 transition-all rounded-full shadow-sm select-none">
              Launch App
            </Link>

          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden text-[#6B7280] hover:text-[#111111] transition-colors p-2 ml-auto">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div className="absolute -bottom-4 left-[10%] right-[10%] h-8 bg-gradient-to-b from-white/20 to-transparent blur-xl pointer-events-none"></div>
        </nav>

        {/* DROPDOWN - Sits directly at the bottom (ZERO GAP) */}
        <div
          className="absolute transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
          onMouseEnter={handleDropdownMouseEnter}
          onMouseLeave={handleDropdownMouseLeave}
          style={{
            top: '76px', // ZERO GAP – touches the bottom of the navbar
            left: dropdownStyle ? `${dropdownStyle.left}px` : '50%',
            transform: 'translateX(-50%)',
            width: dropdownStyle ? `${dropdownStyle.width}px` : '0px',
            opacity: active ? 1 : 0,
            pointerEvents: active ? 'auto' : 'none',
            scale: active ? '1' : '0.95',
            translateY: active ? '0px' : '-8px',
            filter: active ? 'blur(0)' : 'blur(4px)'
          }}
        >
          <div className="w-full bg-white border border-gray-200/80 shadow-2xl shadow-black/10 rounded-2xl overflow-hidden">
            
            {active === "Features" && (
              <div className="p-4 flex gap-3">
                {featuresGridItems.map((item, i) => (
                  <Link key={item.title} href={item.href} className="group/item flex-1 flex flex-col gap-2.5 p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all duration-500 opacity-0 translate-y-2 animate-in" style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'forwards', animationDuration: '500ms' }}>
                    <div className="aspect-video w-full rounded-lg overflow-hidden bg-gray-100">
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#111111] leading-tight">{item.title}</p>
                        <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover/item:text-black group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all duration-300 shrink-0" />
                      </div>
                      <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </Link>
                ))}
                
                {/* 3rd Column: Link to Translator App */}
                <Link href="/translator" className="group/item flex-1 flex flex-col justify-between p-5 rounded-xl bg-gradient-to-br from-green-500/10 via-emerald-500/5 to-transparent border border-green-500/20 hover:border-green-500/40 transition-all duration-500 opacity-0 translate-y-2 animate-in" style={{ animationDelay: `120ms`, animationFillMode: 'forwards', animationDuration: '500ms' }}>
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-green-600 flex items-center justify-center text-white mb-4">
                      <Hand className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-bold text-[#111111]">Launch Translator</p>
                    <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                      Open our interactive app to translate sign language using your webcam or text inputs.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-green-700 group-hover/item:text-green-800 transition-colors">
                    <span>Open Translator App</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all duration-300" />
                  </div>
                </Link>
              </div>
            )}

            {active === "Tech & Impact" && (
              <div className="p-3 flex flex-col gap-1">
                {techImpactListItems.map((item, i) => (
                  <Link key={item.label} href={item.href} className="px-4 py-3 text-sm text-[#6B7280] hover:text-[#111111] hover:bg-gray-50 rounded-xl transition-all duration-300 opacity-0 -translate-x-2 animate-in" style={{ animationDelay: `${i * 50}ms`, animationFillMode: 'forwards', animationDuration: '300ms' }}>
                    {item.label}
                  </Link>
                ))}
              </div>
            )}

          </div>
        </div>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-2 mx-4 bg-white border border-gray-200 rounded-2xl p-4 flex flex-col gap-1 shadow-xl transition-all">
          {[
            { label: "Features", href: "/#features" },
            { label: "Tech & Impact", href: "/#how-it-works" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
            { label: "Launch Translator App", href: "/translator", highlight: true }
          ].map((item) => (
            <Link 
              key={item.label} 
              href={item.href} 
              onClick={() => setOpen(false)} 
              className={`block px-4 py-3 text-[15px] font-semibold rounded-xl transition-colors ${
                item.highlight 
                  ? "text-white bg-green-600 hover:bg-green-700 text-center mt-2 shadow-sm animate-pulse" 
                  : "text-[#6B7280] hover:text-[#111111] hover:bg-gray-50"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}