"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageSquare, Clock, Globe, Zap, School, Briefcase } from "lucide-react";

const barriers = [
  {
    id: 1,
    icon: MessageSquare,
    stat: "70M+",
    label: "The Communication Gap",
    desc: "Deaf individuals face daily barriers interacting with people who do not understand sign language."
  },
  {
    id: 2,
    icon: Clock,
    stat: "24/7",
    label: "Limited Interpreter Availability",
    desc: "Professional interpreters are rarely available during emergencies, schools, or hospital visits."
  },
  {
    id: 3,
    icon: Globe,
    stat: "80%",
    label: "Zero Accessibility",
    desc: "Most websites, services, and public places are designed solely for hearing users."
  },
  {
    id: 4,
    icon: Zap,
    stat: "4x",
    label: "Frustratingly Slow",
    desc: "Writing messages back and forth takes time and interrupts natural conversational flow."
  },
  {
    id: 5,
    icon: School,
    stat: "50%",
    label: "Educational Barriers",
    desc: "Deaf students struggle immensely without proper learning tools, accommodations, or interpreters in classrooms."
  },
  {
    id: 6,
    icon: Briefcase,
    stat: "2x",
    label: "Workplace Exclusion",
    desc: "Sign language users face significantly limited job opportunities and professional growth due to communication hurdles."
  },
];

export default function ProblemSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // --- STRICTLY NON-OVERLAPPING SCROLL MATH ---
  const y1 = useTransform(scrollYProgress, [0, 0.02, 0.10], [0, 0, -400]);
  const o1 = useTransform(scrollYProgress, [0, 0.08, 0.10], [1, 1, 0]);

  const y2 = useTransform(scrollYProgress, [0.14, 0.22, 0.30], [400, 0, -400]);
  const o2 = useTransform(scrollYProgress, [0.14, 0.18, 0.26, 0.30], [0, 1, 1, 0]);

  const y3 = useTransform(scrollYProgress, [0.34, 0.42, 0.50], [400, 0, -400]);
  const o3 = useTransform(scrollYProgress, [0.34, 0.38, 0.46, 0.50], [0, 1, 1, 0]);

  const y4 = useTransform(scrollYProgress, [0.54, 0.62, 0.70], [400, 0, -400]);
  const o4 = useTransform(scrollYProgress, [0.54, 0.58, 0.66, 0.70], [0, 1, 1, 0]);

  const y5 = useTransform(scrollYProgress, [0.74, 0.82, 0.90], [400, 0, -400]);
  const o5 = useTransform(scrollYProgress, [0.74, 0.78, 0.86, 0.90], [0, 1, 1, 0]);

  const y6 = useTransform(scrollYProgress, [0.94, 0.98, 1.00], [400, 0, -400]);
  const o6 = useTransform(scrollYProgress, [0.94, 0.96, 0.98, 1.00], [0, 1, 1, 0]);

  // SAFE ICON EXTRACTION
  const Icon1 = barriers[0].icon;
  const Icon2 = barriers[1].icon;
  const Icon3 = barriers[2].icon;
  const Icon4 = barriers[3].icon;
  const Icon5 = barriers[4].icon;
  const Icon6 = barriers[5].icon;

  return (
    <section className="bg-[#fafafa]">
      <div className="max-w-6xl mx-auto px-6 pt-0 pb-0">
        
        {/* 2-Column Layout - Left Sticky, Right Scrollable */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
          
          {/* LEFT COLUMN: Updated top offset to 'top-24' to perfectly clear the fixed Navbar */}
          <div className="flex-1 lg:sticky lg:top-24 h-fit flex flex-col gap-8">
            
            <div className="flex flex-col gap-3">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#111111] leading-tight">
                Breaking Communication Barriers
              </h2>
              <p className="text-lg text-[#6B7280] leading-relaxed">
                For millions, everyday interactions become overwhelming obstacles. We are building a real-time bridge to tear down the wall of silence.
              </p>
            </div>

            <div className="bg-green-50/30 p-6 rounded-2xl border border-green-100">
              <p className="text-xs text-green-600 uppercase tracking-widest font-bold mb-1">DID YOU KNOW?</p>
              <p className="text-3xl md:text-4xl font-black text-[#111111]">
                466M+ <span className="text-green-500">people</span>
              </p>
              <p className="text-sm text-[#6B7280] mt-1">worldwide have disabling hearing loss.</p>
            </div>
            
            <p className="text-[#6B7280] leading-relaxed">
              This isn't just a statistic. It represents millions of human beings cut off from daily life, work, and connection. The world needs a real-time bridge. 
            </p>
            
            <Link
              href="/translator"
              className="mt-2 inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-400 text-white rounded-full text-sm font-semibold transition-all hover:shadow-lg w-fit"
            >
              See Our Solution
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* RIGHT COLUMN: Updated top offset and height to ensure the card never touches the bottom */}
          <div 
            ref={containerRef} 
            className="flex-1 relative hidden lg:block h-[600vh]"
          >
            {/* Changed sticky top to 'top-24' and height to 'h-[85vh]' for breathing room */}
            <div className="sticky top-24 h-[85vh] overflow-hidden flex flex-col justify-center items-center">
              
              {/* CARD 1 */}
              <motion.div style={{ y: y1, opacity: o1 }} className="absolute left-0 right-0 top-1/2 -translate-y-1/2 max-w-4xl mx-auto px-4">
                <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-xl pointer-events-none">
                  <div className="flex items-start gap-8">
                    <div className="w-20 h-20 shrink-0 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600">
                      <Icon1 className="w-10 h-10" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <h3 className="text-3xl font-bold text-[#111111]">{barriers[0].label}</h3>
                        <span className="text-5xl font-black text-green-500 tracking-tighter">{barriers[0].stat}</span>
                      </div>
                      <p className="text-lg text-[#6B7280] mt-4 leading-relaxed">{barriers[0].desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* CARD 2 */}
              <motion.div style={{ y: y2, opacity: o2 }} className="absolute left-0 right-0 top-1/2 -translate-y-1/2 max-w-4xl mx-auto px-4">
                <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-xl pointer-events-none">
                  <div className="flex items-start gap-8">
                    <div className="w-20 h-20 shrink-0 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600">
                      <Icon2 className="w-10 h-10" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <h3 className="text-3xl font-bold text-[#111111]">{barriers[1].label}</h3>
                        <span className="text-5xl font-black text-green-500 tracking-tighter">{barriers[1].stat}</span>
                      </div>
                      <p className="text-lg text-[#6B7280] mt-4 leading-relaxed">{barriers[1].desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* CARD 3 */}
              <motion.div style={{ y: y3, opacity: o3 }} className="absolute left-0 right-0 top-1/2 -translate-y-1/2 max-w-4xl mx-auto px-4">
                <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-xl pointer-events-none">
                  <div className="flex items-start gap-8">
                    <div className="w-20 h-20 shrink-0 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600">
                      <Icon3 className="w-10 h-10" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <h3 className="text-3xl font-bold text-[#111111]">{barriers[2].label}</h3>
                        <span className="text-5xl font-black text-green-500 tracking-tighter">{barriers[2].stat}</span>
                      </div>
                      <p className="text-lg text-[#6B7280] mt-4 leading-relaxed">{barriers[2].desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* CARD 4 */}
              <motion.div style={{ y: y4, opacity: o4 }} className="absolute left-0 right-0 top-1/2 -translate-y-1/2 max-w-4xl mx-auto px-4">
                <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-xl pointer-events-none">
                  <div className="flex items-start gap-8">
                    <div className="w-20 h-20 shrink-0 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600">
                      <Icon4 className="w-10 h-10" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <h3 className="text-3xl font-bold text-[#111111]">{barriers[3].label}</h3>
                        <span className="text-5xl font-black text-green-500 tracking-tighter">{barriers[3].stat}</span>
                      </div>
                      <p className="text-lg text-[#6B7280] mt-4 leading-relaxed">{barriers[3].desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* CARD 5 */}
              <motion.div style={{ y: y5, opacity: o5 }} className="absolute left-0 right-0 top-1/2 -translate-y-1/2 max-w-4xl mx-auto px-4">
                <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-xl pointer-events-none">
                  <div className="flex items-start gap-8">
                    <div className="w-20 h-20 shrink-0 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600">
                      <Icon5 className="w-10 h-10" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <h3 className="text-3xl font-bold text-[#111111]">{barriers[4].label}</h3>
                        <span className="text-5xl font-black text-green-500 tracking-tighter">{barriers[4].stat}</span>
                      </div>
                      <p className="text-lg text-[#6B7280] mt-4 leading-relaxed">{barriers[4].desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* CARD 6 */}
              <motion.div style={{ y: y6, opacity: o6 }} className="absolute left-0 right-0 top-1/2 -translate-y-1/2 max-w-4xl mx-auto px-4">
                <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-xl pointer-events-none">
                  <div className="flex items-start gap-8">
                    <div className="w-20 h-20 shrink-0 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600">
                      <Icon6 className="w-10 h-10" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <h3 className="text-3xl font-bold text-[#111111]">{barriers[5].label}</h3>
                        <span className="text-5xl font-black text-green-500 tracking-tighter">{barriers[5].stat}</span>
                      </div>
                      <p className="text-lg text-[#6B7280] mt-4 leading-relaxed">{barriers[5].desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

          {/* MOBILE FALLBACK */}
          <div className="lg:hidden grid grid-cols-1 gap-6 mt-4 pb-24">
            {barriers.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <h3 className="text-lg font-bold text-[#111111]">{item.label}</h3>
                        <span className="text-2xl font-black text-green-500 tracking-tighter">{item.stat}</span>
                      </div>
                      <p className="text-sm text-[#6B7280] mt-2 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FINAL CALLOUT BOX */}
        <div className="mt-16 pb-24">
          <div className="p-6 border border-green-100 bg-green-50/30 rounded-xl flex flex-col md:flex-row items-center justify-between shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white shrink-0">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              </div>
              <div>
                <p className="text-base font-bold text-[#111111]">“Everyone deserves to communicate without barriers.”</p>
                <p className="text-sm text-[#6B7280] mt-1">Our AI bridges sign language to text instantly, making conversations inclusive for everyone.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}