"use client";
import { useState, useRef, useCallback, useMemo, useEffect, useId } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, CheckCircle, Play, Camera, Globe, Volume2, Mic, Send, Sparkles,
  Video, Hand, Eye, ScanLine, CircleDot, Square, Maximize2, Pause
} from "lucide-react";

// ========== REAL MARKER HIGHLIGHTER (Covers 2 lines fully) ==========
function Highlighter({
  children,
  color,
}: {
  children: React.ReactNode;
  color: string;
}) {
  const filterId = useId(); 

  return (
<span className="relative inline-block pt-1 pb-6">      {/* SVG Background - Extra room at top/bottom to guarantee 2-line coverage */}
      <span 
  className="absolute
             left-[-18px]
             right-[-35px]
             top-[12px]
             h-[210%]
             overflow-visible
             pointer-events-none
             z-0"      >
        {/* viewBox expanded to 200 height to map evenly across both lines */}
<svg
  width="100%"
  height="100%"
  viewBox="0 0 1000 320"
  preserveAspectRatio="none"
  className="block"
>          <defs>
            <filter id={filterId} x="-10%" y="-30%" width="120%" height="160%">
              <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="4" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          
          <g filter={`url(#${filterId})`}>
            {/* MAIN BRUSH STROKE - Stretched vertically to cover both lines */}
            <path
              d="M 30 20 C 150 0, 300 0, 500 0 L 750 0 C 850 0, 880 15, 910 35 Q 930 45, 950 42 C 960 40, 980 45, 995 55 C 980 65, 950 70, 920 70 C 880 75, 830 75, 800 65 L 500 80 C 300 80, 150 95, 30 140 Q 10 140, 5 110 Q 5 40, 30 20 Z"
              fill={color}
            />
            
            {/* DRY BRUSH STREAKS & SPLITTERS - Stretched from top to bottom */}
            <path d="M 800 10 Q 900 10, 1020 15" stroke={color} strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M 780 25 Q 920 25, 1050 35" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 810 40 Q 930 40, 1030 50" stroke={color} strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M 790 55 Q 910 55, 1010 65" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 820 70 Q 940 70, 1040 80" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M 800 85 Q 880 85, 1000 95" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M 780 100 Q 890 100, 1020 110" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        </svg>
      </span>
      
      {/* Text Content */}
      <span className="relative z-10 inline-block px-2">{children}</span>
    </span>
  );
}

// ========== PASTEL COLOR PALETTE ==========
const pastel = {
  mint: "#b8f3d1",
  skyBlue: "#b2e0fe",
  lavender: "#eac9fa",
  peach: "#fbc9c7",
};

// ========== PIXEL HOVER GRID COMPONENT (UNCHANGED) ==========
function PixelHoverGrid({
  gridSize = 30,
  hoverColor = "#22C55E",
  hoverColor2 = "#16A34A",
  hoverColor3 = "#4ADE80",
  hoverColor4 = "#86EFAC",
  backgroundColor = "transparent",
  animationDuration = 0.8,
  maxOpacity = 0.6,
  borderColor = "#f3f4f6",
  borderWidth = 1,
}) {
  const [animatingPixels, setAnimatingPixels] = useState(new Set());
  const [containerDimensions, setContainerDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setContainerDimensions({ width: rect.width, height: rect.height });
      }
    };
    updateDimensions();
    const resizeObserver = new ResizeObserver(updateDimensions);
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  const actualGridSize = Math.min(gridSize, Math.floor(Math.min(containerDimensions.width, containerDimensions.height) / 8));

  const pixels = useMemo(() => {
    const pixelArray = [];
    for (let row = 0; row < actualGridSize; row++) {
      for (let col = 0; col < actualGridSize; col++) {
        pixelArray.push({ row, col, id: `${row}-${col}` });
      }
    }
    return pixelArray;
  }, [actualGridSize]);

  const handlePixelHover = useCallback((pixelId: string) => {
    setAnimatingPixels((prev) => new Set(prev).add(pixelId));
  }, []);

  const handleAnimationComplete = useCallback((pixelId: string) => {
    setAnimatingPixels((prev) => {
      const newSet = new Set(prev);
      newSet.delete(pixelId);
      return newSet;
    });
  }, []);

  const getPixelColor = useCallback((pixelId: string) => {
    const colors = [hoverColor, hoverColor2, hoverColor3, hoverColor4];
    const hash = pixelId.split("-").reduce((acc, val) => acc + parseInt(val), 0);
    return colors[hash % colors.length];
  }, [hoverColor, hoverColor2, hoverColor3, hoverColor4]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        backgroundColor,
        position: "absolute",
        top: 0,
        left: 0,
        overflow: "hidden",
        cursor: "default",
        userSelect: "none",
        display: "grid",
        gridTemplateColumns: `repeat(${actualGridSize}, 1fr)`,
        gridTemplateRows: `repeat(${actualGridSize}, 1fr)`,
        gap: 0,
        zIndex: 1,
      }}
    >
      {pixels.map((pixel) => {
        const isAnimating = animatingPixels.has(pixel.id);
        return (
          <div
            key={pixel.id}
            style={{
              width: "100%",
              height: "100%",
              position: "relative",
              border: `${borderWidth}px solid ${borderColor}`,
            }}
            onMouseEnter={() => handlePixelHover(pixel.id)}
          >
            <AnimatePresence>
              {isAnimating && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: [0, maxOpacity, maxOpacity * 0.7, 0], scale: [0.8, 1, 1.1, 1.2] }}
                  exit={{ opacity: 0, scale: 1.3 }}
                  transition={{ duration: animationDuration, ease: "easeOut", times: [0, 0.3, 0.7, 1] }}
                  onAnimationComplete={() => handleAnimationComplete(pixel.id)}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: getPixelColor(pixel.id),
                    borderRadius: 2,
                  }}
                />
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

// ========== TYPING ANIMATION HOOK (UNCHANGED) ==========
function useTypingAnimation(text: string, speed = 30) {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayedText("");
    setIsComplete(false);
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        setIsComplete(true);
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return { displayedText, isComplete };
}

// ========== LIVE MESSAGE COMPONENT (UNCHANGED) ==========
function LiveMessage({ text, isActive = false, delay = 0 }: { text: string; isActive?: boolean; delay?: number }) {
  const { displayedText, isComplete } = useTypingAnimation(text, 40);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={`relative p-4 rounded-2xl border transition-all duration-300 ${
        isActive 
          ? "bg-[#16A34A]/5 border-[#16A34A]/30 shadow-[0_0_20px_rgba(22,163,74,0.1)]" 
          : "bg-gray-50/80 border-gray-100 hover:bg-gray-50"
      }`}
    >
      <div className="flex items-start gap-3">
        {isActive && (
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-[#16A34A] mt-2 shrink-0"
          />
        )}
        <div className="flex-1">
          <p className="text-sm text-[#111111] leading-relaxed font-medium">
            {displayedText}
            {!isComplete && isActive && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="inline-block w-[2px] h-4 bg-[#16A34A] ml-1 align-middle"
              />
            )}
          </p>
          {isComplete && isActive && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-1 mt-2"
            >
              <Sparkles className="w-3 h-3 text-[#16A34A]" />
              <span className="text-[10px] text-[#16A34A] font-medium uppercase tracking-wider">AI Translated</span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ========== VIDEO TRANSLATION COMPONENT (UNCHANGED) ==========
function VideoTranslationDemo() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [detectedSign, setDetectedSign] = useState("");
  const [confidence, setConfidence] = useState(0);
  const [translatedText, setTranslatedText] = useState<{ text: string; isActive: boolean }[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Simulated sign detection sequence matching video timing
  useEffect(() => {
    if (!isPlaying) return;

    const signs = [
      { sign: "Hello", text: "Hello, how are you?", confidence: 96, time: 2000 },
      { sign: "My Name", text: "My name is Alex.", confidence: 94, time: 5000 },
      { sign: "Nice Meet", text: "Nice to meet you", confidence: 98, time: 8000 },
    ];

    let currentIndex = 0;

    const runSequence = () => {
      if (currentIndex < signs.length) {
        const current = signs[currentIndex];

        setDetectedSign(current.sign);
        setConfidence(current.confidence);

        setTimeout(() => {
          setTranslatedText((prev) => [...prev, { text: current.text, isActive: currentIndex === signs.length - 1 }]);
        }, 800);

        currentIndex++;
      } else {
        // Reset after completion
        setTimeout(() => {
          setTranslatedText([]);
          setDetectedSign("");
          setConfidence(0);
          currentIndex = 0;
          runSequence();
        }, 4000);
      }
    };

    // Start sequence with delays
    const timeouts = signs.map((sign, index) => {
      return setTimeout(() => {
        setDetectedSign(sign.sign);
        setConfidence(sign.confidence);
        setTimeout(() => {
          setTranslatedText((prev) => [...prev, { text: sign.text, isActive: index === signs.length - 1 }]);
        }, 800);
      }, sign.time);
    });

    // Reset timeout
    const resetTimeout = setTimeout(() => {
      setTranslatedText([]);
      setDetectedSign("");
      setConfidence(0);
      // Restart
      runSequence();
    }, 12000);

    return () => {
      timeouts.forEach(clearTimeout);
      clearTimeout(resetTimeout);
    };
  }, [isPlaying]);

  return (
    <div className="w-full max-w-[1100px] mx-auto">
      {/* Main Translation Interface */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative bg-white border border-gray-200 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,.08)] overflow-hidden"
      >
        {/* Browser Header */}
        <div className="flex items-center gap-2 px-5 py-3.5 border-b border-gray-100 bg-[#FAFAFA]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="px-4 py-1.5 rounded-lg bg-white border border-gray-100 text-[11px] text-gray-400 font-mono flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#16A34A]/20 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
              </div>
              signspeak.app/translator
            </div>
          </div>
          <div className="w-16 flex justify-end">
            <Maximize2 className="w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Translation Content - Side by Side */}
        <div className="grid md:grid-cols-2 min-h-[500px]">

          {/* LEFT: Video / Sign Input */}
          <div className="bg-gray-900 p-5 flex flex-col relative overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between mb-4 z-10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#16A34A]/20 flex items-center justify-center">
                  <Video className="w-4 h-4 text-[#16A34A]" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-white">Sign Language Video</span>
                  <p className="text-[10px] text-gray-400">Real-time detection</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-red-500"
                />
                <span className="text-[10px] text-red-400 font-medium">LIVE</span>
              </div>
            </div>

            {/* Video Feed Area - REAL VIDEO */}
            <div className="flex-1 bg-black rounded-2xl border border-gray-700 relative overflow-hidden flex items-center justify-center">
              {/* Grid overlay */}
              <div className="absolute inset-0 opacity-20 z-10 pointer-events-none">
                <div className="w-full h-full" style={{
                  backgroundImage: 'linear-gradient(rgba(22,163,74,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(22,163,74,0.3) 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }} />
              </div>

              {/* REAL VIDEO ELEMENT */}
             <video
  ref={videoRef}
  className="absolute inset-0 w-full h-full object-cover"
  autoPlay
  loop
  muted
  playsInline
  poster="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=640&h=480&fit=crop"
>
  <source src="/assets/video/sign.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

              {/* Video overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-20 pointer-events-none" />

              {/* Play/Pause button overlay */}
              <div className="absolute inset-0 flex items-center justify-center z-30">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/30 transition-all"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 text-white" />
                  ) : (
                    <Play className="w-6 h-6 text-white ml-1" />
                  )}
                </button>
              </div>

              {/* Detection overlay */}
              <AnimatePresence>
                {detectedSign && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-4 left-4 bg-black/70 backdrop-blur-md rounded-xl px-3 py-2 border border-[#16A34A]/40 z-30"
                  >
                    <div className="flex items-center gap-2">
                      <ScanLine className="w-4 h-4 text-[#16A34A]" />
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase">Detected Sign</p>
                        <p className="text-sm font-semibold text-white">{detectedSign}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Corner brackets */}
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#16A34A]/50 rounded-tr-lg z-20" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#16A34A]/50 rounded-bl-lg z-20" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#16A34A]/50 rounded-br-lg z-20" />
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#16A34A]/50 rounded-tl-lg z-20" />

              {/* Bottom video info */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 bg-black/50 backdrop-blur-sm rounded-full px-4 py-2">
                <Hand className="w-4 h-4 text-[#16A34A]" />
                <span className="text-xs text-white font-medium">Sign Language Input</span>
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-black/40 rounded-full px-3 py-1.5">
                  <CircleDot className="w-3 h-3 text-[#16A34A] animate-pulse" />
                  <span className="text-[10px] text-white">Hand Detected</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-400">Confidence</span>
                  <span className="text-xs font-semibold text-[#16A34A]">{confidence}%</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <Square className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>

            {/* Confidence Bar */}
            <div className="mt-3">
              <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#16A34A] to-[#4ADE80] rounded-full"
                  animate={{ width: `${confidence}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Text Output */}
          <div className="bg-white p-5 flex flex-col border-l border-gray-100">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#16A34A]/10 flex items-center justify-center">
                  <Volume2 className="w-4 h-4 text-[#16A34A]" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#111111]">Translation Output</span>
                  <p className="text-[10px] text-gray-400">Real-time text</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 rounded-full px-3 py-1">
                <span className="text-[10px] text-gray-500">ASL</span>
                <ArrowRight className="w-3 h-3 text-gray-400" />
                <span className="text-[10px] text-gray-500">English</span>
              </div>
            </div>

            {/* Translation Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto min-h-[300px]">
              <AnimatePresence>
                {translatedText.length === 0 && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-3">
                      <Sparkles className="w-8 h-8 text-gray-300" />
                    </div>
                    <p className="text-sm text-gray-400 font-medium">Waiting for signs...</p>
                    <p className="text-xs text-gray-300 mt-1">Show your hand to begin translation</p>
                  </motion.div>
                )}

                {translatedText.map((msg, index) => (
                  <LiveMessage 
                    key={index}
                    text={msg.text}
                    isActive={msg.isActive}
                    delay={index * 0.2}
                  />
                ))}
              </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl border border-gray-100 p-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#16A34A]/20 to-[#22C55E]/10 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-[#16A34A]" />
                </div>
                <input 
                  type="text" 
                  placeholder="Type text to translate to sign..." 
                  className="flex-1 bg-transparent text-sm text-[#111111] placeholder-gray-400 outline-none" 
                  readOnly 
                />
                <button className="w-8 h-8 rounded-full bg-[#16A34A] flex items-center justify-center hover:bg-[#16A34A]/90 transition-colors shrink-0">
                  <Send className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Info Cards */}
      <div className="relative mt-6">
        <div className="flex justify-center gap-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 shadow-sm flex items-center gap-2"
          >
            <Hand className="w-4 h-4 text-[#16A34A]" />
            <span className="text-xs font-medium text-gray-700">Hand Tracking Active</span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 shadow-sm flex items-center gap-2"
          >
            <Eye className="w-4 h-4 text-[#16A34A]" />
            <span className="text-xs font-medium text-gray-700">AI Vision Processing</span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 shadow-sm flex items-center gap-2"
          >
            <Globe className="w-4 h-4 text-[#16A34A]" />
            <span className="text-xs font-medium text-gray-700">Multi-Language Support</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ========== MAIN HERO SECTION ==========
export default function HeroSection() {
  return (
    <section className="relative bg-white pt-20 pb-24 px-6 overflow-hidden">

      {/* Pixel Hover Grid Background */}
      <PixelHoverGrid 
        gridSize={30}
        hoverColor="#22C55E"
        hoverColor2="#16A34A"
        hoverColor3="#4ADE80"
        hoverColor4="#86EFAC"
        backgroundColor="transparent"
        animationDuration={0.8}
        maxOpacity={0.6}
        borderColor="#f3f4f6"
        borderWidth={1}
      />

      {/* Soft Blurred Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute -top-40 -left-40 w-[800px] h-[800px] rounded-full bg-green-100/10 blur-3xl"></div>
        <div className="absolute -top-20 -right-40 w-[600px] h-[600px] rounded-full bg-blue-100/10 blur-3xl"></div>
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-white blur-3xl"></div>
      </div>

      {/* ALL CONTENT */}
      <div className="max-w-6xl mx-auto flex flex-col items-center" style={{ position: "relative", zIndex: 10, pointerEvents: "none" }}>

        {/* Text Content */}
        <div className="text-center flex flex-col items-center">

          {/* Heading - Plain text, untouched */}
          <h1 className="animate-fade-up delay-100 
                        text-[40px] sm:text-[52px] md:text-[64px] lg:text-[72px] 
                        font-extrabold tracking-[-0.05em] 
                        leading-tight lg:leading-[78px] 
                        text-[#111111] max-w-[760px] text-center mb-7">
            <span className="text-[#16A34A]" style={{ fontFamily: "'Singsong', cursive, sans-serif" }}>Translate</span>
            Sign Language
            <br />
            Into Text <span className="text-[#16A34A]" style={{ fontFamily: "'Singsong', cursive, sans-serif" }}>Instantly</span>
          </h1>

          {/* Description - BOTH LINES NOW WRAPPED IN THE REAL MARKER */}
          <p className="animate-fade-up delay-200 text-[20px] leading-[34px] tracking-[-0.01em] text-[#6B7280] max-w-[620px] text-center font-normal mb-10">
            <Highlighter color={pastel.mint}>
  Translate sign language into text in real time using your camera.
  <br />
  <span className="inline-block mt-2">
    Fast, accurate, and accessible.
  </span>
</Highlighter>
          </p>

          {/* Buttons - untouched */}
          <div className="animate-fade-up delay-300 flex items-center gap-4" style={{ pointerEvents: "auto" }}>

            <Link
              href="/translator"
              className="group relative h-14 px-7 bg-[#111111] text-white rounded-[14px] text-base font-semibold flex items-center justify-center gap-2 overflow-hidden transition-all duration-300 shadow-[0_8px_24px_rgba(17,17,17,0.12)] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(0,0,0,0.18)]"
            >
              <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-out"></span>
              <span className="relative z-10 flex items-center gap-2 group-hover:text-black transition-colors duration-500 delay-100">
                Start Translating 
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>

            <button className="group relative h-14 px-7 bg-white text-[#111827] rounded-[14px] text-base font-semibold flex items-center justify-center gap-2 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-[#E5E7EB] hover:border-gray-400">
              <span className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/80 to-transparent transform skew-x-[-20deg] group-hover:left-[150%] transition-all duration-700 ease-in-out"></span>
              <span className="absolute inset-0 bg-gray-100 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></span>
              <span className="relative z-10 flex items-center gap-2">
                <Play className="w-4 h-4 text-gray-400 group-hover:text-[#111111] group-hover:translate-x-0.5 transition-all duration-300" /> 
                Watch Demo
              </span>
            </button>

          </div>
        </div>

        {/* Video Translation Demo */}
        <div className="w-full mt-[72px]" style={{ pointerEvents: "auto" }}>
          <VideoTranslationDemo />
        </div>

        {/* Stats Row */}
        <div className="w-full max-w-[800px] mt-16 grid grid-cols-3 gap-4" style={{ pointerEvents: "auto" }}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white border border-gray-200 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
          >
            <p className="text-3xl font-bold tracking-tight text-[#111111]">95%</p>
            <p className="text-xs text-[#6B7280] mt-1 font-medium">Accuracy</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white border border-gray-200 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
          >
            <p className="text-3xl font-bold tracking-tight text-[#111111] font-mono">&lt;120ms</p>
            <p className="text-xs text-[#6B7280] mt-1 font-medium">Latency</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white border border-gray-200 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
          >
            <p className="text-3xl font-bold tracking-tight text-[#111111] font-mono">30FPS</p>
            <p className="text-xs text-[#6B7280] mt-1 font-medium">Detection</p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}