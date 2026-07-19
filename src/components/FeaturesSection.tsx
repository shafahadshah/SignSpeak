"use client";

import React, { forwardRef, useRef, useState, useEffect, useId } from "react";
import { motion } from "framer-motion";
import { Hand, Camera, Brain, Globe, Lock, Type } from "lucide-react";

// --- Self-contained `cn` helper ---
const cn = (...classes: (string | undefined | null | false)[]) => {
  return classes.filter(Boolean).join(" ");
};

// --- Self-contained `AnimatedBeam` component ---
interface AnimatedBeamProps {
  className?: string;
  containerRef: React.RefObject<HTMLElement | null>;
  fromRef: React.RefObject<HTMLElement | null>;
  toRef: React.RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  pathColor?: string;
  pathWidth?: number;
  pathOpacity?: number;
  gradientStartColor?: string;
  gradientStopColor?: string;
  delay?: number;
  duration?: number;
  repeat?: number;
  repeatDelay?: number;
  startXOffset?: number;
  startYOffset?: number;
  endXOffset?: number;
  endYOffset?: number;
}

const AnimatedBeam: React.FC<AnimatedBeamProps> = ({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 5,
  delay = 0,
  pathColor = "#e5e7eb",
  pathWidth = 2.5,
  pathOpacity = 0.5,
  gradientStartColor = "#8b5cf6",
  gradientStopColor = "#22c55e",
  repeat = Infinity,
  repeatDelay = 0,
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
}) => {
  const id = useId();
  const [pathD, setPathD] = useState("");
  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 });

  const gradientCoordinates = reverse
    ? {
        x1: ["90%", "-10%"],
        x2: ["100%", "0%"],
        y1: ["0%", "0%"],
        y2: ["0%", "0%"],
      }
    : {
        x1: ["10%", "110%"],
        x2: ["0%", "100%"],
        y1: ["0%", "0%"],
        y2: ["0%", "0%"],
      };

  useEffect(() => {
    const updatePath = () => {
      if (containerRef.current && fromRef.current && toRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const rectA = fromRef.current.getBoundingClientRect();
        const rectB = toRef.current.getBoundingClientRect();

        const svgWidth = containerRect.width;
        const svgHeight = containerRect.height;
        setSvgDimensions({ width: svgWidth, height: svgHeight });

        const startX = rectA.left - containerRect.left + rectA.width / 2 + startXOffset;
        const startY = rectA.top - containerRect.top + rectA.height / 2 + startYOffset;
        const endX = rectB.left - containerRect.left + rectB.width / 2 + endXOffset;
        const endY = rectB.top - containerRect.top + rectB.height / 2 + endYOffset;

        const controlY = startY - curvature;
        const d = `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`;
        setPathD(d);
      }
    };

    const resizeObserver = new ResizeObserver(() => updatePath());
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    updatePath();
    return () => resizeObserver.disconnect();
  }, [containerRef, fromRef, toRef, curvature, startXOffset, startYOffset, endXOffset, endYOffset]);

  return (
    <svg
      fill="none"
      width={svgDimensions.width}
      height={svgDimensions.height}
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none absolute top-0 left-0 transform-gpu stroke-2", className)}
      viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
    >
      <path d={pathD} stroke={pathColor} strokeWidth={pathWidth} strokeOpacity={pathOpacity} strokeLinecap="round" />
      <path d={pathD} strokeWidth={pathWidth} stroke={`url(#${id})`} strokeOpacity="1" strokeLinecap="round" />
      <defs>
        <motion.linearGradient
          className="transform-gpu"
          id={id}
          gradientUnits={"userSpaceOnUse"}
          initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
          animate={{
            x1: gradientCoordinates.x1,
            x2: gradientCoordinates.x2,
            y1: gradientCoordinates.y1,
            y2: gradientCoordinates.y2,
          }}
          transition={{ delay, duration, ease: [0.16, 1, 0.3, 1], repeat, repeatDelay }}
        >
          <stop stopColor={gradientStartColor} stopOpacity="0"></stop>
          <stop stopColor={gradientStartColor}></stop>
          <stop offset="32.5%" stopColor={gradientStopColor}></stop>
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0"></stop>
        </motion.linearGradient>
      </defs>
    </svg>
  );
};

// --- Circle Wrapper for Animated Beam ---
const Circle = forwardRef<HTMLDivElement, { className?: string; children?: React.ReactNode }>(
  ({ className, children }, ref) => (
    <div
      ref={ref}
      className={cn(
        "z-10 flex size-12 items-center justify-center rounded-full border border-gray-200 bg-white/90 p-3 shadow-sm backdrop-blur-sm transition-all duration-300",
        className
      )}
    >
      {children}
    </div>
  )
);
Circle.displayName = "Circle";

// --- MAIN COMPONENT ---
export default function AnimatedTranslationFlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const lockRef = useRef<HTMLDivElement>(null);
  const brainRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);

  return (
    <section className="bg-[#FAFAFA] py-24 px-4 border-y border-gray-200/30 relative overflow-hidden">
      {/* Background Blur Orb (Adds depth) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gradient-to-r from-indigo-200/30 via-purple-200/30 to-emerald-200/30 rounded-full blur-3xl pointer-events-none" />

      <style>
        {`
          @import url("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");
          .poppins-font { font-family: "Poppins", sans-serif; }
          
          @keyframes scan {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
          }
          .animate-scan {
            animation: scan 3s linear infinite;
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
          }
          .animate-float {
            animation: float 4s ease-in-out infinite;
          }
        `}
      </style>

      <div className="max-w-6xl mx-auto flex flex-col items-center poppins-font relative z-10">
        {/* Badge */}
        <button className="bg-white/80 backdrop-blur-sm border border-gray-200/80 text-sm text-gray-600 px-6 py-2.5 rounded-full shadow-lg shadow-gray-200/50 hover:shadow-xl hover:border-indigo-300 transition-all duration-300">
          Core Features
        </button>

        {/* Heading */}
        <h2 className="text-gray-900 font-semibold text-4xl md:text-[48px] mt-6 tracking-tight text-center leading-tight">
          Translation at the <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 bg-clip-text text-transparent">speed of light</span>.
        </h2>
        <p className="text-base text-gray-500 max-w-2xl mt-3 text-center leading-relaxed">
          Watch AI connect signs, text, and languages instantly. Everything runs locally for total privacy.
        </p>

        {/* 3-Column Grid with Premium Frame */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 p-3 rounded-3xl border border-gray-200/60 bg-white/40 backdrop-blur-sm shadow-[0_0_40px_-15px_rgba(0,0,0,0.05)]">

          {/* --- LEFT CARD: Camera & Sign Detection --- */}
          <div className="group relative rounded-2xl bg-white p-[2px] hover:bg-gradient-to-br hover:from-indigo-400 hover:via-purple-400 hover:to-emerald-400 transition-all duration-500">
            <div className="rounded-[1.3rem] bg-white p-6 h-full flex flex-col shadow-[0_4px_20px_-8px_rgba(0,0,0,0.05)] group-hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] transition-all duration-300">
              <div className="relative w-full h-40 bg-gray-50/80 rounded-xl border border-gray-200 overflow-hidden flex items-center justify-center">
                {/* Clean Background Grid */}
                <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_8px,rgba(0,0,0,0.02)_8px,rgba(0,0,0,0.02)_9px),repeating-linear-gradient(90deg,transparent,transparent_8px,rgba(0,0,0,0.02)_8px,rgba(0,0,0,0.02)_9px)]" />
                
                {/* Animated Scanning Line */}
                <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent animate-scan" />

                {/* Corner Brackets */}
                <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-gray-400/60 group-hover:border-indigo-500 transition-colors duration-300" />
                <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-gray-400/60 group-hover:border-indigo-500 transition-colors duration-300" />
                <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-gray-400/60 group-hover:border-indigo-500 transition-colors duration-300" />
                <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-gray-400/60 group-hover:border-indigo-500 transition-colors duration-300" />
                
                {/* Recording Dot */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-colors duration-300">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse group-hover:bg-emerald-500 transition-colors duration-300" />
                  <span className="text-[8px] text-red-500 uppercase tracking-wider group-hover:text-emerald-600 transition-colors duration-300">Live</span>
                </div>

                {/* Central Glowing Hand */}
                <div className="relative z-10 flex flex-col items-center gap-1 animate-float">
                  <div className="w-14 h-14 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center group-hover:border-indigo-400/60 group-hover:shadow-[0_0_30px_-8px_rgba(99,102,241,0.2)] transition-all duration-300">
                    <Hand className="w-7 h-7 text-gray-600 group-hover:text-indigo-500 transition-colors duration-300" />
                  </div>
                  <Camera className="w-4 h-4 text-gray-400 mt-1 group-hover:text-indigo-500 transition-colors duration-300" />
                </div>
              </div>
              <h3 className="text-gray-900 font-medium text-lg mt-5">Live Camera Input</h3>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                Instantly capture sign language gestures using your device's camera with zero lag.
              </p>
            </div>
          </div>

          {/* --- CENTER CARD: Animated AI Engine --- */}
          <div className="group relative rounded-2xl bg-white p-[2px] hover:bg-gradient-to-br hover:from-indigo-400 hover:via-purple-400 hover:to-emerald-400 transition-all duration-500">
            <div className="rounded-[1.3rem] bg-white p-6 h-full flex flex-col shadow-[0_4px_20px_-8px_rgba(0,0,0,0.05)] group-hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] transition-all duration-300">
              <div className="relative w-full h-40 flex items-center justify-center overflow-hidden" ref={containerRef}>
                
                {/* Glowing Orb behind Brain */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-colors duration-500" />

                <div className="flex size-full max-w-[240px] flex-col items-stretch justify-between py-2 relative z-10">
                  {/* Row 1 */}
                  <div className="flex flex-row justify-between px-4">
                    <Circle ref={cameraRef} className="group-hover:border-indigo-400 transition-colors duration-300">
                      <Camera className="w-4 h-4 text-gray-500 group-hover:text-indigo-500 transition-colors duration-300" />
                    </Circle>
                    <Circle ref={handRef} className="group-hover:border-indigo-400 transition-colors duration-300">
                      <Hand className="w-4 h-4 text-gray-500 group-hover:text-indigo-500 transition-colors duration-300" />
                    </Circle>
                  </div>
                  {/* Row 2 (Center) */}
                  <div className="flex flex-row justify-between px-2">
                    <Circle ref={lockRef} className="size-10 group-hover:border-purple-400 transition-colors duration-300">
                      <Lock className="w-4 h-4 text-gray-500 group-hover:text-purple-500 transition-colors duration-300" />
                    </Circle>
                    <Circle ref={brainRef} className="size-16 border-2 border-gray-200 shadow-sm group-hover:border-emerald-400/70 group-hover:shadow-[0_0_40px_-8px_rgba(52,211,153,0.3)] transition-all duration-300">
                      <Brain className="w-8 h-8 text-gray-800 group-hover:text-emerald-600 transition-colors duration-300" />
                    </Circle>
                    <Circle ref={globeRef} className="size-10 group-hover:border-purple-400 transition-colors duration-300">
                      <Globe className="w-4 h-4 text-gray-500 group-hover:text-purple-500 transition-colors duration-300" />
                    </Circle>
                  </div>
                  {/* Row 3 */}
                  <div className="flex flex-row justify-center">
                    <Circle ref={typeRef} className="group-hover:border-emerald-400 transition-colors duration-300">
                      <Type className="w-4 h-4 text-gray-500 group-hover:text-emerald-500 transition-colors duration-300" />
                    </Circle>
                  </div>
                </div>

                {/* Multi-Color Animated Beams (Indigo → Purple → Emerald) */}
                <AnimatedBeam duration={3} containerRef={containerRef} fromRef={cameraRef} toRef={brainRef} curvature={-30} gradientStartColor="#6366f1" gradientStopColor="#a855f7" />
                <AnimatedBeam duration={3} containerRef={containerRef} fromRef={handRef} toRef={brainRef} curvature={30} gradientStartColor="#6366f1" gradientStopColor="#22c55e" />
                <AnimatedBeam duration={3} containerRef={containerRef} fromRef={brainRef} toRef={lockRef} reverse curvature={-20} gradientStartColor="#a855f7" gradientStopColor="#6366f1" />
                <AnimatedBeam duration={3} containerRef={containerRef} fromRef={brainRef} toRef={globeRef} reverse curvature={20} gradientStartColor="#22c55e" gradientStopColor="#a855f7" />
                <AnimatedBeam duration={3} containerRef={containerRef} fromRef={brainRef} toRef={typeRef} reverse gradientStartColor="#a855f7" gradientStopColor="#22c55e" />
              </div>
              <h3 className="text-gray-900 font-medium text-lg mt-5 text-center">AI Translation Core</h3>
              <p className="text-sm text-gray-500 mt-2 text-center leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                Powered by lightning‑fast ML, processing all inputs securely.
              </p>
            </div>
          </div>

          {/* --- RIGHT CARD: Text & Translation Output --- */}
          <div className="group relative rounded-2xl bg-white p-[2px] hover:bg-gradient-to-br hover:from-indigo-400 hover:via-purple-400 hover:to-emerald-400 transition-all duration-500">
            <div className="rounded-[1.3rem] bg-white p-6 h-full flex flex-col shadow-[0_4px_20px_-8px_rgba(0,0,0,0.05)] group-hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] transition-all duration-300">
              <div className="relative w-full h-40 bg-gray-50/80 rounded-xl border border-gray-200 overflow-hidden flex items-center justify-center p-4">
                {/* Chat Bubble UI with Glass Effect */}
                <div className="w-full max-w-[170px] bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-3 shadow-lg flex flex-col gap-2 relative group-hover:border-purple-300 transition-colors duration-300">
                  <div className="flex items-center gap-2 text-[10px] text-gray-500 group-hover:text-indigo-600 transition-colors duration-300">
                    <Globe className="w-3 h-3 text-gray-400 group-hover:text-indigo-500 transition-colors duration-300" />
                    <span>ASL → EN</span>
                  </div>
                  <div className="bg-emerald-500/10 border border-emerald-200 rounded-xl px-3 py-2.5 text-xs text-emerald-700 w-fit shadow-sm group-hover:bg-emerald-500/15 group-hover:border-emerald-300 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.15)] transition-all duration-300">
                    <span className="flex items-center gap-1.5">
                      Hello!
                      <span className="w-1 h-3 bg-emerald-500 animate-pulse ml-0.5 rounded-full shadow-[0_0_6px_rgba(52,211,153,0.5)]"></span>
                    </span>
                  </div>
                  <div className="bg-gray-50 rounded-xl px-3 py-2.5 text-[10px] text-gray-500 mt-1 border border-gray-200 group-hover:border-indigo-200 group-hover:text-indigo-700 transition-colors duration-300">
                    How are you?
                  </div>
                </div>
              </div>
              <h3 className="text-gray-900 font-medium text-lg mt-5">Instant Text Output</h3>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                See translated text appear in real‑time with support for multiple global languages.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}