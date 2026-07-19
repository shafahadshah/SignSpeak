"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Hand, Brain, Type, CheckCircle, Play, Pause, Maximize2, AlertCircle, Cpu, Activity, Terminal } from "lucide-react";

// ==============================================
// REAL CAMERA COMPONENT (Step 1)
// ==============================================

const RealCameraVisual = ({ 
  stream, 
  setStream, 
  hasPermission, 
  setHasPermission, 
  error, 
  setError 
}: {
  stream: MediaStream | null;
  setStream: (s: MediaStream | null) => void;
  hasPermission: boolean | null;
  setHasPermission: (p: boolean | null) => void;
  error: string;
  setError: (e: string) => void;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const handleEnableCamera = async () => {
    try {
      const newStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      setStream(newStream);
      setHasPermission(true);
      setError("");
    } catch (err) {
      console.error("Camera error:", err);
      setError("Camera access denied or unavailable.");
      setHasPermission(false);
    }
  };

  return (
    <div className="relative w-full h-full rounded-2xl bg-black overflow-hidden border border-gray-800 shadow-inner group">
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="text-[10px] text-white/60 font-mono tracking-wider flex items-center gap-2">
          {hasPermission ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              LIVE_CAMERA_FEED
            </>
          ) : "CAMERA_OFFLINE"}
        </div>
        <Maximize2 className="w-3.5 h-3.5 text-white/40" />
      </div>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`w-full h-full object-cover transition-opacity duration-700 ${hasPermission ? 'opacity-100' : 'opacity-0'}`}
      />

      {!hasPermission && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-950 p-6 text-center z-10">
          <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mb-4 border border-gray-800">
            {error ? <AlertCircle className="w-8 h-8 text-red-500" /> : <Camera className="w-8 h-8 text-gray-500" />}
          </div>
          <p className="text-gray-200 font-medium mb-2">{error || "Initialize Camera"}</p>
          <p className="text-gray-500 text-xs max-w-[200px] mb-6">
            {error || "Allow browser access to see real-time hand detection."}
          </p>
          {!error && (
            <button 
              onClick={handleEnableCamera}
              className="px-5 py-2 bg-white text-black text-xs font-bold rounded-full hover:bg-gray-200 transition-colors"
            >
              Grant Access
            </button>
          )}
        </div>
      )}

      {hasPermission && (
        <>
          <motion.div 
            className="absolute left-0 right-0 h-[2px] bg-green-500/80 shadow-[0_0_15px_rgba(34,197,94,0.8)] z-10 pointer-events-none"
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
          />
          
          <div className="absolute top-12 left-6 w-10 h-10 border-t-2 border-l-2 border-green-500/60 rounded-tl-lg pointer-events-none" />
          <div className="absolute top-12 right-6 w-10 h-10 border-t-2 border-r-2 border-green-500/60 rounded-tr-lg pointer-events-none" />
          <div className="absolute bottom-6 left-6 w-10 h-10 border-b-2 border-l-2 border-green-500/60 rounded-bl-lg pointer-events-none" />
          <div className="absolute bottom-6 right-6 w-10 h-10 border-b-2 border-r-2 border-green-500/60 rounded-br-lg pointer-events-none" />

          <div className="absolute bottom-6 right-6 flex flex-col items-end gap-1 pointer-events-none">
            <div className="text-[10px] text-green-400 font-mono bg-black/40 px-2 py-0.5 rounded backdrop-blur-md">FPS: 30</div>
            <div className="text-[10px] text-green-400 font-mono bg-black/40 px-2 py-0.5 rounded backdrop-blur-md">CONFIDENCE: 98%</div>
          </div>
        </>
      )}
    </div>
  );
};

// ==============================================
// VIDEO HAND TRACKING (Step 2)
// ==============================================

const VideoHandTrackingVisual = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="relative w-full h-full rounded-2xl bg-black overflow-hidden border border-gray-800 shadow-inner flex items-center justify-center">
      <div className="relative z-10 w-full max-w-[320px] aspect-[9/16] rounded-xl overflow-hidden border border-gray-700 shadow-2xl bg-gray-900">
        <video
          ref={videoRef}
          src="/assets/video/hand.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <canvas className="absolute inset-0 w-full h-full pointer-events-none opacity-50" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-green-900/10 to-black pointer-events-none" />

      <motion.div 
        className="absolute left-0 right-0 h-[2px] bg-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.3)] z-20 pointer-events-none"
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
      />

      <div className="absolute bottom-4 left-4 right-4 bg-gray-900/90 backdrop-blur-md p-3 rounded-xl border border-gray-800 z-20">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] text-gray-400 font-mono">SOURCE: hand.mp4</span>
          <span className="text-[10px] text-green-500 font-mono font-bold animate-pulse">ANALYZING...</span>
        </div>
        <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-green-500" 
            animate={{ width: ["40%", "80%", "50%", "90%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
        </div>
      </div>
    </div>
  );
};

// ==============================================
// PRO MAX AI ANALYSIS VISUAL (Step 3)
// Brand Level UI: Holographic HUD + Neural Core
// ==============================================

const LEFT_HEX_DATA = [
  { val: "0x1A2B3C", dur: 1.4 },
  { val: "0x4D5E6F", dur: 1.8 },
  { val: "0x7A8B9C", dur: 1.2 },
  { val: "0x3D4E5F", dur: 1.6 },
  { val: "0x6A7B8C", dur: 1.9 },
  { val: "0x9D0E1F", dur: 1.3 },
  { val: "0x2A3B4C", dur: 1.7 },
  { val: "0x5D6E7F", dur: 1.5 },
  { val: "0x8A9B0C", dur: 1.6 },
  { val: "0x1D2E3F", dur: 1.4 },
  { val: "0x4A5B6C", dur: 1.8 },
  { val: "0x7D8E9F", dur: 1.3 }
];

const RIGHT_PROC_DATA = [
  { val: "PROC_102", dur: 1.3 },
  { val: "PROC_584", dur: 1.7 },
  { val: "PROC_930", dur: 1.5 },
  { val: "PROC_214", dur: 1.9 },
  { val: "PROC_765", dur: 1.2 },
  { val: "PROC_409", dur: 1.6 },
  { val: "PROC_853", dur: 1.4 },
  { val: "PROC_318", dur: 1.8 },
  { val: "PROC_627", dur: 1.5 },
  { val: "PROC_942", dur: 1.3 },
  { val: "PROC_156", dur: 1.7 },
  { val: "PROC_503", dur: 1.6 }
];

const ProMaxAIVisual = () => {
  return (
    <div className="relative w-full h-full rounded-2xl bg-black overflow-hidden border border-gray-800 shadow-inner flex items-center justify-center">
      {/* Deep Space Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-950/40 via-black to-black"></div>
      
      {/* Grid Floor Effect */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)', backgroundSize: '40px 40px', transform: 'perspective(500px) rotateX(60deg) translateY(100px) scale(2)' }}>
      </div>

      {/* Central Processing Core */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        
        {/* Outer Rotating Ring */}
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }} 
          className="absolute w-72 h-72 border border-dashed border-blue-500/20 rounded-full" 
        />
        
        {/* Inner Counter-Rotating Ring */}
        <motion.div 
          animate={{ rotate: -360 }} 
          transition={{ repeat: Infinity, duration: 12, ease: "linear" }} 
          className="absolute w-56 h-56 border border-blue-500/10 rounded-full" 
        />

        {/* Pulse Radar */}
        <motion.div
          className="absolute w-40 h-40 rounded-full border border-blue-400/30"
          animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
        />

        {/* Glassmorphism Core Module */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative bg-gray-900/60 backdrop-blur-xl p-8 rounded-3xl border border-blue-500/30 shadow-[0_0_50px_rgba(59,130,246,0.15)] flex flex-col items-center gap-4"
        >
          <Cpu className="w-16 h-16 text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.8)]" />
          
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-400 animate-pulse" />
            <span className="text-[10px] text-blue-300 font-mono uppercase tracking-widest">Neural Engine Active</span>
          </div>

          {/* Floating Data Particles */}
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(96,165,250,1)]"
              animate={{ 
                x: [Math.cos(i * 1.2) * 60, Math.cos(i * 1.2 + 4) * 60],
                y: [Math.sin(i * 1.2) * 60, Math.sin(i * 1.2 + 4) * 60],
                opacity: [0, 1, 0]
              }}
              transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.3 }}
              style={{ top: "50%", left: "50%" }}
            />
          ))}
        </motion.div>
      </div>

      {/* Side Data Streams */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-1 opacity-30 font-mono text-[8px] text-blue-400 pointer-events-none">
        {LEFT_HEX_DATA.map((item, i) => (
          <motion.div 
            key={`left-${i}`}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ repeat: Infinity, duration: item.dur, delay: i * 0.1 }}
          >
            {item.val}
          </motion.div>
        ))}
      </div>

      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-1 opacity-30 font-mono text-[8px] text-blue-400 pointer-events-none text-right">
        {RIGHT_PROC_DATA.map((item, i) => (
          <motion.div 
            key={`right-${i}`}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ repeat: Infinity, duration: item.dur, delay: i * 0.1 }}
          >
            {item.val}
          </motion.div>
        ))}
      </div>

      {/* Top Status Indicators */}
      <div className="absolute top-6 right-6 flex flex-col gap-2 z-20">
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" />
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping delay-75" />
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping delay-150" />
      </div>
    </div>
  );
};

// ==============================================
// BRAND LEVEL TEXT CONVERSION (Step 4)
// Premium Terminal / Code Editor Aesthetic
// ==============================================

const BrandLevelTextVisual = () => {
  const [text, setText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const phrases = ["Hello ", "How are you?", "Nice to meet you!", "Thank you "];
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    setIsComplete(false);
    setText("");
    
    const currentPhrase = phrases[phraseIndex];
    let currentIndex = 0;
    
    const typeInterval = setInterval(() => {
      if (currentIndex < currentPhrase.length) {
        setText(currentPhrase.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
        setIsComplete(true);
        
        // Reset after delay
        setTimeout(() => {
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }, 2500);
      }
    }, 60 + Math.random() * 40); // Random typing speed for realism

    return () => clearInterval(typeInterval);
  }, [phraseIndex]);

  return (
    <div className="relative w-full h-full rounded-2xl bg-black overflow-hidden border border-gray-800 shadow-inner flex items-center justify-center p-6">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

      <div className="w-full max-w-sm bg-gray-900/90 backdrop-blur-xl rounded-xl border border-gray-700/50 p-6 font-mono text-sm min-h-[160px] flex flex-col relative shadow-2xl overflow-hidden">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-green-500" />
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Output_Stream_v2.0</span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500/50" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
            <div className="w-2 h-2 rounded-full bg-green-500/50" />
          </div>
        </div>
        
        {/* Typing Area */}
        <div className="flex-1 flex items-start">
          <span className="text-green-500 mr-2 select-none">{">"}</span>
          <span className="whitespace-pre-wrap leading-relaxed text-lg text-white font-medium min-h-[28px]">
            {text}
          </span>
          
          {/* Blinking Cursor */}
          {!isComplete && (
            <motion.span 
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-2.5 h-6 bg-green-500 ml-1 mt-1 align-middle"
            />
          )}
        </div>

        {/* Success State Overlay */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute right-4 bottom-4 bg-green-500/10 border border-green-500/30 rounded-full p-2 backdrop-blur-md"
            >
              <div className="flex items-center gap-2 px-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-[10px] text-green-400 font-bold uppercase">Translated</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Decorative Corner Accents */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-green-500/30 rounded-tl-lg" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-green-500/30 rounded-br-lg" />
      </div>
    </div>
  );
};

// ==============================================
// MAIN COMPONENT
// ==============================================

export default function HowItWorks({ autoPlayInterval = 4000 }: { autoPlayInterval?: number }) {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  
  // Shared camera state across all steps
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [error, setError] = useState<string>("");
  
  // Fix for dynamic icon rendering in JSX
  const ActiveIcon = [Camera, Hand, Brain, Type][activeStep];

  // Cleanup camera stream on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  // Auto-play logic
  useEffect(() => {
    if (!isPlaying || !autoPlayInterval) return;
    const timer = setInterval(() => setActiveStep((prev) => (prev + 1) % 4), autoPlayInterval);
    return () => clearInterval(timer);
  }, [isPlaying, autoPlayInterval]);

  const steps = [
    { 
      title: "Enable Camera", 
      desc: "Open real PC camera for detection.", 
      visual: (
        <RealCameraVisual 
          stream={stream} 
          setStream={setStream} 
          hasPermission={hasPermission} 
          setHasPermission={setHasPermission} 
          error={error} 
          setError={setError} 
        />
      ) 
    },
    { 
      title: "Show Signs", 
      desc: "Real-time hand landmark tracking.", 
      visual: <VideoHandTrackingVisual /> 
    },
    { 
      title: "AI Analyzes", 
      desc: "Neural network processes gestures.", 
      visual: <ProMaxAIVisual /> 
    },
    { 
      title: "Instant Text", 
      desc: "Real gesture-to-text conversion.", 
      visual: <BrandLevelTextVisual /> 
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 bg-white min-h-screen flex flex-col items-center justify-center">
      <div className="max-w-7xl w-full mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">How It Works</h2>
            <p className="text-lg text-gray-500 max-w-lg leading-relaxed">Experience seamless translation from sign language to text.</p>
          </div>
          {autoPlayInterval && (
            <button onClick={() => setIsPlaying(!isPlaying)} className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-full text-sm font-semibold text-gray-700 transition-all self-start md:self-auto">
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isPlaying ? "Pause Demo" : "Auto-Play"}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: Step List */}
          <div className="lg:col-span-5 flex flex-col gap-3 sticky top-24">
            {steps.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <div
                  key={i}
                  onMouseEnter={() => { setActiveStep(i); setIsPlaying(false); }}
                  className="group relative cursor-pointer py-6 px-6 rounded-2xl transition-colors duration-300"
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-gray-100 rounded-2xl shadow-sm"
                      initial={{ scale: 1 }}
                      animate={{ scale: 0.98 }}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}

                  <div className="relative flex items-center justify-between z-10">
                    <div className="flex-1">
                      <h3 className={`text-4xl font-bold tracking-tight transition-colors duration-300 ${isActive ? "text-gray-900" : "text-gray-400 group-hover:text-gray-600"}`}>
                        Step {i + 1}
                      </h3>
                    </div>
                    <span className={`text-lg font-medium font-mono transition-colors duration-300 ${isActive ? "text-gray-900" : "text-gray-300"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="relative z-10 overflow-hidden"
                      >
                        <p className="text-base text-gray-500 mt-3 font-medium pl-1">
                          {step.title} — {step.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: High-UI/UX Visual Tab */}
          <div className="lg:col-span-7 relative perspective-1000">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative bg-white rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-gray-100 p-2"
            >
              {/* Dynamic Context Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center text-white">
                    <ActiveIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                      {String(activeStep + 1).padStart(2, "0")} / {steps[activeStep].title.toUpperCase()}
                    </p>
                    <p className="text-[10px] text-gray-400">Interactive Preview Module</p>
                  </div>
                </div>
                
                {autoPlayInterval && isPlaying && (
                  <div className="w-24 h-1 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gray-900"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: autoPlayInterval / 1000, ease: "linear", repeat: Infinity }}
                    />
                  </div>
                )}
              </div>

              {/* Visual Content Area */}
              <div className="relative aspect-[4/3] bg-gray-50 rounded-2xl overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, x: 10, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1.02 }}
                    exit={{ opacity: 0, x: -10, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute inset-0 p-4"
                  >
                    {steps[activeStep].visual}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Status Bar */}
              <div className="flex items-center justify-between px-6 py-3 mt-2">
                <div className="flex gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                </div>
                <p className="text-[10px] text-gray-400 font-mono">SYSTEM_STATUS: ONLINE</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}