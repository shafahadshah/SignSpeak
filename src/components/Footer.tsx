"use client";

import Link from "next/link";

// --- BUILT-IN CN UTILITY ---
function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

// --- OFFICIAL MAGIC UI KINETIC TEXT ---
type As = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";

type KineticTextProps = React.HTMLAttributes<HTMLElement> & {
  text: string;
  as?: As;
};

function KineticText({
  text,
  as: Tag = "h1",
  className = "",
  style,
  ...rest
}: KineticTextProps) {
  const mergedStyle = {
    "--hover-padding": "calc(1em / 12)",
    "--text-stroke-width": "calc(1em * 125 / 6000)",
    ...(style as React.CSSProperties | undefined),
  } as React.CSSProperties;

  return (
    <Tag
      {...rest}
      className={cn("flex flex-wrap font-[300]", className)}
      style={mergedStyle}
    >
      {text.split("").map((letter, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="[will-change:font-weight,-webkit-text-stroke-width,padding] [-webkit-text-stroke-color:transparent] [-webkit-text-stroke-width:var(--text-stroke-width)] [transition:font-weight_0.4s,_-webkit-text-stroke-color_0.4s,_padding_0.4s] hover:[padding-inline:var(--hover-padding)] hover:font-[900] hover:[-webkit-text-stroke-color:currentcolor] hover:[-webkit-text-stroke-width:calc(var(--text-stroke-width)*2)] has-[+span+span:hover]:font-[400] has-[+span:hover]:[padding-inline:var(--hover-padding)] has-[+span:hover]:font-[600] [:hover+&]:[padding-inline:var(--hover-padding)] [:hover+&]:font-[600] [:hover+span+&]:font-[400]"
        >
          {letter === " " ? "\u00A0" : letter}
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </Tag>
  );
}

// --- MAIN FOOTER COMPONENT ---
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1a1a1a] text-white pt-16 md:pt-24 pb-0 md:pb-0 px-6 md:px-10 border-t border-gray-700">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Quote Section */}
        <div className="mb-12 md:mb-20">
          <p className="text-xs md:text-sm text-gray-400 uppercase tracking-wider mb-1">
            As Vanilla Ice Once Said,
          </p>
          <h2 className="text-2xl md:text-4xl font-normal tracking-tight text-white">
            anything less than the best is a felony.
          </h2>
        </div>

        {/* Massive Brand Logotype */}
        <div className="relative justify-center w-full -ml-2 md:-ml-4 mb-16 md:mb-24">
          <KineticText
            text="signspeak"
            as="h1"
            className="text-[6rem] md:text-[12rem] tracking-[-5%] font-bold leading-none text-white whitespace-nowrap font-['Qurova'] [font-optical-sizing:auto]"
          />
        </div>

        {/* Bottom Footer Layout */}
        <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-4">
          
          {/* Left Column: Contact & Legal */}
          <div className="flex flex-col gap-6 md:gap-8">
            
            {/* Email & Social Links */}
            <div className="flex flex-wrap items-center gap-4">
              {/* White by default, turns Bright Green ONLY on Hover */}
              <a 
                href="mailto:hello@signspeak.com" 
                className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full font-medium text-sm hover:bg-green-500 hover:text-white transition-colors"
              >
                hello@signspeak.com
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </a>
              
              <div className="flex items-center gap-4">
                <a href="#" aria-label="X" className="text-gray-400 hover:text-green-500 transition-colors">
                  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-5 h-5">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-green-500 transition-colors">
                  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-5 h-5">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Location / Badge - 3 bars turn green together when hovered */}
            <div className="flex items-center gap-3 text-xs md:text-sm text-gray-400 group">
              <div className="flex flex-col gap-1 w-6">
                <div className="h-1 w-full bg-gray-600 group-hover:bg-green-500 rounded-sm transition-colors"></div>
                <div className="h-1 w-full bg-gray-600 group-hover:bg-green-500 rounded-sm transition-colors"></div>
                <div className="h-1 w-full bg-gray-600 group-hover:bg-green-500 rounded-sm transition-colors"></div>
              </div>
              <span>Based In The Beautiful<br />USA &amp; Online Worldwide</span>
            </div>

            {/* Copyright */}
            <p className="text-xs text-gray-500 mt-2 md:mt-4">
              SignSpeak © {currentYear} All Rights Reserved
            </p>
          </div>

          {/* Right Column: Navigation Links */}
          <div className="flex flex-col gap-3 md:gap-4 md:items-end">
            <Link href="/" className="text-sm text-gray-400 hover:text-green-500 transition-colors">
              Home
            </Link>
            
            
            <button 
              onClick={scrollToTop}
              className="text-sm text-gray-400 hover:text-green-500 transition-colors cursor-pointer text-left md:text-right"
            >
              Back to Top
            </button>
          </div>
          
        </div>
      </div>
    </footer>
  );
}