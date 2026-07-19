"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

function Eye() {
  const [pupilPos, setPupilPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate mouse position relative to center of screen (-1 to 1)
      const w = window.innerWidth;
      const h = window.innerHeight;
      const mouseX = (e.clientX / w) * 2 - 1;
      const mouseY = (e.clientY / h) * 2 - 1;

      // Max distance the pupil can move (in pixels)
      const maxMove = 16; 

      setPupilPos({
        x: mouseX * maxMove,
        y: mouseY * maxMove,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="flex gap-6 md:gap-12 justify-center items-center mb-12">
      {/* Left Eye */}
      <svg viewBox="0 0 100 120" className="w-24 h-28 md:w-36 md:h-40 overflow-visible">
        {/* Eyebrow - Raised high for expression */}
        <path 
          d="M 20 35 Q 50 15 80 35" 
          fill="none" 
          stroke="#171717" 
          strokeWidth="6" 
          strokeLinecap="round" 
        />
        
        {/* Sclera (White part) */}
        <circle cx="50" cy="75" r="38" fill="white" stroke="#171717" strokeWidth="4" />
        
        {/* Moving Pupil Group */}
        <g transform={`translate(${pupilPos.x}, ${pupilPos.y})`}>
          {/* Iris */}
          <circle cx="50" cy="75" r="14" fill="#262626" />
          {/* Pupil */}
          <circle cx="50" cy="75" r="7" fill="black" />
          {/* Catchlight (Reflection) */}
          <circle cx="54" cy="71" r="3.5" fill="white" />
        </g>
      </svg>

      {/* Right Eye */}
      <svg viewBox="0 0 100 120" className="w-24 h-28 md:w-36 md:h-40 overflow-visible">
        {/* Eyebrow - Raised high for expression */}
        <path 
          d="M 20 35 Q 50 15 80 35" 
          fill="none" 
          stroke="#171717" 
          strokeWidth="6" 
          strokeLinecap="round" 
        />
        
        {/* Sclera (White part) */}
        <circle cx="50" cy="75" r="38" fill="white" stroke="#171717" strokeWidth="4" />
        
        {/* Moving Pupil Group */}
        <g transform={`translate(${pupilPos.x}, ${pupilPos.y})`}>
          {/* Iris */}
          <circle cx="50" cy="75" r="14" fill="#262626" />
          {/* Pupil */}
          <circle cx="50" cy="75" r="7" fill="black" />
          {/* Catchlight (Reflection) */}
          <circle cx="54" cy="71" r="3.5" fill="white" />
        </g>
      </svg>
    </div>
  );
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-white">
      
      {/* The Interactive Eyes with Eyebrows */}
      <Eye />

      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-neutral-900 tracking-tight">
        Uh oh, page not found.
      </h1>
      
      <p className="text-base md:text-lg text-neutral-500 mb-10 max-w-md leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 px-8 py-3.5 bg-neutral-900 text-white font-medium rounded-full hover:bg-neutral-800 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        <ArrowLeft className="w-5 h-5" /> Back to Home
      </Link>
    </div>
  );
}