// src/app/translator/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import {
  Camera,
  CameraOff,
  Send,
  RotateCcw,
  Hand,
  Loader2,
  ChevronDown,
  BookOpen,
  Sparkles,
  Play,
  Volume2,
  Search,
  CheckCircle,
  HelpCircle,
  Hash,
  Home
} from "lucide-react";
import service from '@/services/service';
import {
  detectGesture,
  ALL_GESTURES,
  generateVirtualHand,
  Landmark,
  GestureDetail
} from "@/services/gestureEngine";

const maxVideoSize = 224;
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '_NOTHING', '_SPACE'];
const THRESHOLD = 5;
const THRESHOLDS: { [key: string]: number } = { S: 3, E: 5, A: 5, N: 6, R: 5 };

// Configuration for AI Model Optimization
const USE_HAND_CROP = false;
const FLIP_HORIZONTAL = false;

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4], // Thumb
  [0, 5], [5, 6], [6, 7], [7, 8], // Index
  [5, 9], [9, 10], [10, 11], [11, 12], // Middle
  [9, 13], [13, 14], [14, 15], [15, 16], // Ring
  [13, 17], [17, 18], [18, 19], [19, 20], // Pinky
  [0, 17] // Palm
];

function drawHandLandmarks(ctx: CanvasRenderingContext2D, landmarks: any[]) {
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;

  // Draw connectors (lines)
  ctx.strokeStyle = "rgba(167, 139, 250, 0.8)"; // Premium Neon Purple line
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (const [start, end] of HAND_CONNECTIONS) {
    const pt1 = landmarks[start];
    const pt2 = landmarks[end];
    if (pt1 && pt2) {
      ctx.beginPath();
      ctx.moveTo(pt1.x * width, pt1.y * height);
      ctx.lineTo(pt2.x * width, pt2.y * height);
      ctx.stroke();
    }
  }

  // Draw joints (dots)
  for (let i = 0; i < landmarks.length; i++) {
    const pt = landmarks[i];
    ctx.beginPath();
    ctx.arc(pt.x * width, pt.y * height, i === 0 ? 8 : 5, 0, 2 * Math.PI);

    if ([4, 8, 12, 16, 20].includes(i)) {
      ctx.fillStyle = "#10B981"; // Emerald green for tips
    } else {
      ctx.fillStyle = "#F59E0B"; // Neon Amber/Orange for joints
    }

    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

// Draw the Cyber Grid and Avatar hand
function drawAvatarHand(ctx: CanvasRenderingContext2D, landmarks: Landmark[]) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;

  // Draw Cyber grid background
  ctx.fillStyle = "#0c0a0f";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(139, 92, 246, 0.08)";
  ctx.lineWidth = 1;
  const step = 20;
  for (let x = 0; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Draw Avatar connectors (neon blue)
  ctx.strokeStyle = "rgba(6, 182, 212, 0.85)"; // Neon Cyan
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (const [start, end] of HAND_CONNECTIONS) {
    const pt1 = landmarks[start];
    const pt2 = landmarks[end];
    if (pt1 && pt2) {
      ctx.beginPath();
      ctx.moveTo(pt1.x * w, pt1.y * h);
      ctx.lineTo(pt2.x * w, pt2.y * h);
      ctx.stroke();
    }
  }

  // Draw Avatar joints (neon pink / magenta)
  for (let i = 0; i < landmarks.length; i++) {
    const pt = landmarks[i];
    ctx.beginPath();
    ctx.arc(pt.x * w, pt.y * h, i === 0 ? 9 : 6, 0, 2 * Math.PI);

    if ([4, 8, 12, 16, 20].includes(i)) {
      ctx.fillStyle = "#ec4899"; // Pink for tips
    } else {
      ctx.fillStyle = "#8b5cf6"; // Violet for joints
    }

    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

// LERP function for animation
function lerpLandmarks(from: Landmark[], to: Landmark[], t: number): Landmark[] {
  const result: Landmark[] = [];
  for (let i = 0; i < 21; i++) {
    const f = from[i] || { x: 0.5, y: 0.85, z: 0 };
    const o = to[i] || { x: 0.5, y: 0.85, z: 0 };
    result.push({
      x: f.x + (o.x - f.x) * t,
      y: f.y + (o.y - f.y) * t,
      z: (f.z ?? 0) + ((o.z ?? 0) - (f.z ?? 0)) * t
    });
  }
  return result;
}

const loadScript = (src: string) => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') return resolve(false);
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
    document.head.appendChild(script);
  });
};

export default function TranslatorPage() {
  const [activeMode, setActiveMode] = useState<"gesture" | "spelling">("gesture");
  const [signHistory, setSignHistory] = useState<{ type: "sign" | "text" | "spelled"; value: string }[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const mode = params.get("mode");
      if (mode === "gesture" || mode === "spelling") {
        setActiveMode(mode);
      }
    }
  }, []);
  const [textInput, setTextInput] = useState("");
  const [isModelLoading, setIsModelLoading] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [error, setError] = useState<string>("");
  const [buildingWord, setBuildingWord] = useState("");

  const [calibrationLogs, setCalibrationLogs] = useState<{ id: string; time: string; mode: string; result: string; details: string }[]>([]);
  const [showRawLogs, setShowRawLogs] = useState(false);

  const hasMounted = useRef(false);

  // Load from localStorage AFTER mount (avoids hydration mismatch)
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem('sign_history');
      if (savedHistory) setSignHistory(JSON.parse(savedHistory));
      const savedLogs = localStorage.getItem('calibration_logs');
      if (savedLogs) setCalibrationLogs(JSON.parse(savedLogs));
    } catch {}
    hasMounted.current = true;
  }, []);

  // Persist signHistory to localStorage (skip initial mount)
  useEffect(() => {
    if (hasMounted.current) {
      localStorage.setItem('sign_history', JSON.stringify(signHistory));
    }
  }, [signHistory]);

  // Persist calibrationLogs to localStorage (skip initial mount)
  useEffect(() => {
    if (hasMounted.current) {
      localStorage.setItem('calibration_logs', JSON.stringify(calibrationLogs));
    }
  }, [calibrationLogs]);

  const lastLogTimeRef = useRef<number>(0);
  const prevDetailsRef = useRef<string>("");
  const prevResultRef = useRef<string>("");

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const outputCanvasRef = useRef<HTMLCanvasElement>(null);
  const avatarCanvasRef = useRef<HTMLCanvasElement>(null);

  // Recognition States
  const prevLetterRef = useRef('');
  const countRef = useRef(0);
  const wordsRef = useRef('');
  const silenceCountRef = useRef(0);

  const [detectedGesture, setDetectedGesture] = useState<string | null>(null);
  const gestureCountRef = useRef(0);
  const prevGestureRef = useRef<string | null>(null);
  const GESTURE_THRESHOLD = 5;

  // Guide filter states
  const [showGestureGuide, setShowGestureGuide] = useState(true);
  const [guideSearch, setGuideSearch] = useState("");
  const [guideTab, setGuideTab] = useState<"All" | "Letters" | "Numbers" | "Phrases" | "Two-Handed">("All");

  // Avatar Animation States
  const [avatarText, setAvatarText] = useState("");
  const [avatarStatus, setAvatarStatus] = useState("Idle");
  const [avatarSpeed, setAvatarSpeed] = useState(800); // ms per sign
  const avatarIndexRef = useRef(0);
  const avatarTimerRef = useRef(0);
  const avatarIsPlayingRef = useRef(false);
  const [avatarIsPlayingState, setAvatarIsPlayingState] = useState(false);
  const lastTimeRef = useRef(0);

  const landmarkHistory = useRef<{ landmarks: Landmark[][]; time: number }[]>([]);

  // Sign Dictionary for spelt word lookup
  const signDictionary: { [key: string]: string } = {
    'HELLO': '👋 Hello',
    'HI': '👋 Hi',
    'THANKYOU': '🙏 Thank You',
    'THANKS': '🙏 Thanks',
    'YES': '👍 Yes',
    'NO': '👎 No',
    'HELP': '🆘 Help',
    'PLEASE': '🙌 Please',
    'SORRY': '🤝 Sorry',
    'STOP': '🛑 Stop',
    'WAIT': '⏳ Wait',
    'EAT': '🍽️ Eat',
    'FOOD': '🍽️ Food',
    'DRINK': '🥤 Drink',
    'WATER': '💧 Water',
    'LOVE': '❤️ Love',
    'LIKE': '👍 Like',
    'WANT': '🙏 Want',
    'NEED': '🙏 Need',
    'MORE': '🤌 More',
    'GOOD': '👍 Good',
    'BAD': '👎 Bad',
    'OK': '👌 OK',
    'FAMILY': '👨‍👩‍👧‍👦 Family',
    'FRIEND': '🤝 Friend',
    'SCHOOL': '🏫 School',
    'WORK': '💼 Work',
    'HOME': '🏠 Home',
    'GOODMORNING': '☀️ Good Morning',
    'GOODNIGHT': '🌙 Good Night',
    'GOODBYE': '👋 Goodbye',
    'BYE': '👋 Bye',
    'NAME': '📛 Name',
    'WHAT': '❓ What',
    'WHERE': '📍 Where',
    'WHEN': '🕐 When',
    'HOW': '❓ How',
    'WHY': '❓ Why',
    'WHO': '👤 Who',
    'PHONE': '📞 Phone',
    'MONEY': '💰 Money',
  };

  // 1. Live stream binding
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch(console.error);
    }
  }, [stream]);

  useEffect(() => {
    return () => {
      if (stream) stream.getTracks().forEach(track => track.stop());
    };
  }, [stream]);

  // Load calibration logs from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('calibration_logs');
      if (saved) {
        setCalibrationLogs(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load calibration logs:", e);
    }
  }, []);

  const addCalibrationLog = (logEntry: { mode: string; result: string; details: string }) => {
    setCalibrationLogs((prev) => {
      if (prev.length > 0 &&
        prev[0].result === logEntry.result &&
        prev[0].details === logEntry.details) {
        return prev;
      }
      const newLog = {
        id: Math.random().toString(36).substring(2, 9),
        time: new Date().toLocaleTimeString(),
        ...logEntry
      };
      const updated = [newLog, ...prev].slice(0, 50);
      try {
        localStorage.setItem('calibration_logs', JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save calibration logs:", e);
      }
      return updated;
    });
  };

  // 2. Avatar Canvas Drawing Loop
  useEffect(() => {
    let active = true;

    const renderLoop = (time: number) => {
      if (!active) return;

      const canvas = avatarCanvasRef.current;
      if (!canvas) {
        requestAnimationFrame(renderLoop);
        return;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        requestAnimationFrame(renderLoop);
        return;
      }

      const deltaTime = time - (lastTimeRef.current || time);
      lastTimeRef.current = time;

      const words = avatarText.toUpperCase().trim();

      if (avatarIsPlayingRef.current && words.length > 0) {
        setAvatarStatus(`Animating...`);
        avatarTimerRef.current += deltaTime;

        // Break text into items (letters/spaces/gestures)
        const parts: string[] = [];
        // Check if full string is a special gesture phrase first
        if (ALL_GESTURES.some(g => g.name.toUpperCase() === words)) {
          parts.push(words);
        } else {
          // Standard letters/spaces spelling
          for (let i = 0; i < words.length; i++) {
            parts.push(words[i]);
          }
        }

        const partIndex = avatarIndexRef.current;
        if (partIndex < parts.length) {
          const currentPart = parts[partIndex];
          const prevPart = partIndex > 0 ? parts[partIndex - 1] : " ";

          const fromLandmarks = generateVirtualHand(prevPart);
          const toLandmarks = generateVirtualHand(currentPart);

          const tNorm = Math.min(1.0, avatarTimerRef.current / avatarSpeed);

          // First 30% of time is LERP, remaining 70% is holding
          let lerpT = 1.0;
          if (tNorm < 0.3) {
            lerpT = tNorm / 0.3;
          }

          const currentLandmarks = lerpLandmarks(fromLandmarks, toLandmarks, lerpT);
          drawAvatarHand(ctx, currentLandmarks);

          // Draw active letter label
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 20px 'Söhne', Arial";
          ctx.textAlign = "center";
          ctx.fillText(currentPart === " " ? "SPACE" : currentPart, canvas.width / 2, canvas.height - 20);

          if (avatarTimerRef.current >= avatarSpeed) {
            avatarTimerRef.current = 0;
            avatarIndexRef.current++;
          }
        } else {
          // Finished animating
          avatarIsPlayingRef.current = false;
          setAvatarIsPlayingState(false);
          avatarIndexRef.current = 0;
          avatarTimerRef.current = 0;
          setAvatarStatus("Idle");
          // Clear visualizer
          const neutralHand = generateVirtualHand(" ");
          drawAvatarHand(ctx, neutralHand);
        }
      } else {
        // Draw neutral pose
        const neutralHand = generateVirtualHand(" ");
        drawAvatarHand(ctx, neutralHand);
      }

      requestAnimationFrame(renderLoop);
    };

    requestAnimationFrame(renderLoop);

    return () => {
      active = false;
    };
  }, [avatarText, avatarSpeed]);

  const startAvatarAnimation = (text: string) => {
    setAvatarText(text);
    avatarIndexRef.current = 0;
    avatarTimerRef.current = 0;
    avatarIsPlayingRef.current = true;
    setAvatarIsPlayingState(true);
    lastTimeRef.current = performance.now();
  };

  const handleEnableCamera = async () => {
    try {
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" }
      });
      setStream(newStream);
      setHasPermission(true);
      setError("");
      setIsModelLoading(true);

      // Load MediaPipe Hands script
      await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js');

      // Load model & OpenCV in worker
      await service.load();
      setIsModelLoading(false);
    } catch (err) {
      console.error("Camera error:", err);
      setError("Camera access denied or failed to load libraries.");
      setHasPermission(false);
      setIsModelLoading(false);
    }
  };

  const handleTurnOffCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setHasPermission(false);
    }
  };

  const handleSendText = () => {
    if (!textInput.trim()) return;
    const cleanVal = textInput.trim();
    setSignHistory((prev) => [...prev, { type: "text", value: cleanVal }]);
    setTextInput("");
    // Trigger visualizer
    startAvatarAnimation(cleanVal);
  };

  const handleReset = () => {
    setSignHistory([]);
    wordsRef.current = '';
    setBuildingWord('');
    prevLetterRef.current = '';
    countRef.current = 0;
    silenceCountRef.current = 0;
    setDetectedGesture(null);
    gestureCountRef.current = 0;
    prevGestureRef.current = null;
  };

  // THE WORD PROCESSOR WITH DICTIONARY
  const processWord = async () => {
    if (!wordsRef.current.trim()) return;
    const currentWord = wordsRef.current;

    // Clear building word state immediately to show progress
    wordsRef.current = '';
    setBuildingWord('');

    const normalizedWord = currentWord.toUpperCase().replace(/\s/g, '');
    const foundSign = signDictionary[normalizedWord];
    let finalText = '';

    if (foundSign) {
      finalText = foundSign;
    } else {
      // Call autocorrect API
      try {
        const res = await fetch(`/api/autocorrect?word=${encodeURIComponent(currentWord)}`);
        if (res.ok) {
          const data = await res.json();
          finalText = data.correctedWord || currentWord.toUpperCase();
        } else {
          finalText = currentWord.toUpperCase();
        }
      } catch (err) {
        console.error("Autocorrect API error:", err);
        finalText = currentWord.toUpperCase();
      }
    }

    if ('speechSynthesis' in window) {
      const cleanText = finalText.replace(/[^\w\s]/g, '').toLowerCase();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      window.speechSynthesis.speak(utterance);
    }

    setSignHistory((prev) => [...prev, { type: "spelled", value: finalText }]);
    // Play on avatar
    startAvatarAnimation(finalText);
  };

  const handleLetterUpdate = (letterValue: string) => {
    if (letterValue === '_NOTHING') {
      silenceCountRef.current++;
      // If no gesture/hand is present for ~3 seconds (~45 frames), auto-convert
      if (silenceCountRef.current > 45) {
        if (wordsRef.current.trim().length > 0) {
          processWord();
        }
        silenceCountRef.current = 0;
      }
    } else {
      silenceCountRef.current = 0;
    }

    if (letterValue !== prevLetterRef.current) {
      const threshold = THRESHOLDS[prevLetterRef.current] || THRESHOLD;
      if (countRef.current > threshold) {
        if (prevLetterRef.current === '_SPACE') {
          processWord();
        } else if (prevLetterRef.current !== '_NOTHING') {
          wordsRef.current += prevLetterRef.current;
          setBuildingWord(wordsRef.current);
        }
      }
      countRef.current = 0;
    } else {
      countRef.current++;
    }
    prevLetterRef.current = letterValue;
  };

  // AI DETECTION LOOP
  useEffect(() => {
    if (!hasPermission || !stream || isModelLoading) return;

    let active = true;
    let isProcessing = false;
    let hands: any = null;

    const initializeMediaPipe = async () => {
      try {
        if (typeof (window as any).Hands === 'undefined') {
          console.log("Loading MediaPipe Hands script...");
          await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js');
        }

        if (!active) return;

        hands = new (window as any).Hands({
          locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
        });

        // Set maxNumHands to 2 to support two-handed gestures!
        hands.setOptions({
          maxNumHands: 2,
          modelComplexity: 1,
          minDetectionConfidence: 0.6,
          minTrackingConfidence: 0.6
        });

        hands.onResults((results: any) => {
          if (!active) return;

          const canvas = canvasRef.current;
          const video = videoRef.current;
          const outputCanvas = outputCanvasRef.current;
          if (!canvas || !video || !outputCanvas) return;

          const ctx = canvas.getContext('2d');
          if (!ctx) return;

          // Adjust canvas size to match video dimensions dynamically
          if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
          }

          // Draw the video frame to visible canvas
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

          let hasHands = false;
          if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            hasHands = true;
            // Draw visual tracking joints/lines for ALL detected hands
            for (const handLandmarks of results.multiHandLandmarks) {
              drawHandLandmarks(ctx, handLandmarks);
            }
          }

          if (hasHands) {
            // Push frames into history for dynamic speed checking
            const frameItem = {
              landmarks: results.multiHandLandmarks,
              time: Date.now()
            };
            landmarkHistory.current.push(frameItem);
            if (landmarkHistory.current.length > 15) {
              landmarkHistory.current.shift();
            }

            // --- GESTURE & LETTER ENGINE (PRIORITY) ---
            const gesture = detectGesture(
              results.multiHandLandmarks,
              activeMode,
              landmarkHistory.current,
              (metrics) => {
                const detailsStr = `Thumb:${metrics.thumb} | Index:${metrics.index} | Middle:${metrics.middle} | Ring:${metrics.ring} | Pinky:${metrics.pinky} | Size:${metrics.palmSize.toFixed(3)}`;
                const now = Date.now();
                if (now - lastLogTimeRef.current > 600 || prevDetailsRef.current !== detailsStr || prevResultRef.current !== (metrics.result || "No Match")) {
                  addCalibrationLog({
                    mode: activeMode,
                    result: metrics.result || "No Match",
                    details: detailsStr
                  });
                  lastLogTimeRef.current = now;
                  prevDetailsRef.current = detailsStr;
                  prevResultRef.current = metrics.result || "No Match";
                }
              }
            );

            if (gesture) {
              // Draw gesture name overlay
              ctx.font = 'bold 26px Arial';
              ctx.fillStyle = '#10B981';
              ctx.strokeStyle = '#000000';
              ctx.lineWidth = 4;
              ctx.textAlign = 'center';
              ctx.strokeText(gesture, canvas.width / 2, 45);
              ctx.fillText(gesture, canvas.width / 2, 45);

              setDetectedGesture(gesture);

              if (activeMode === "gesture") {
                if (gesture === prevGestureRef.current) {
                  gestureCountRef.current++;
                } else {
                  gestureCountRef.current = 0;
                }
                prevGestureRef.current = gesture;

                // Confirm gesture after threshold frames
                if (gestureCountRef.current === GESTURE_THRESHOLD) {
                  setSignHistory((prev) => {
                    // Avoid duplicate consecutive gestures
                    if (prev.length > 0 && prev[prev.length - 1].value === gesture) return prev;
                    return [...prev, { type: 'sign', value: gesture }];
                  });

                  // Trigger text-to-speech
                  if ('speechSynthesis' in window) {
                    const cleanText = gesture.replace(/[^\w\s]/g, '').trim();
                    const utterance = new SpeechSynthesisUtterance(cleanText);
                    window.speechSynthesis.speak(utterance);
                  }
                }
              } else {
                // Spelling mode: treat the returned gesture character (A-Z) directly!
                handleLetterUpdate(gesture);
              }

              // Skip TFJS prediction pipeline since geometric engine is active
              return;
            } else {
              // No geometric gesture detected — clear state
              prevGestureRef.current = null;
              gestureCountRef.current = 0;
              setDetectedGesture(null);
            }

            // --- TFJS FALLBACK (Spelling Mode) ---
            if (isProcessing) return;
            isProcessing = true;

            const tfjsOutputCanvas = outputCanvasRef.current;
            if (!tfjsOutputCanvas) { isProcessing = false; return; }
            const outputCtx = tfjsOutputCanvas.getContext('2d', { willReadFrequently: true });
            if (outputCtx) {
              outputCtx.clearRect(0, 0, maxVideoSize, maxVideoSize);

              outputCtx.save();
              if (FLIP_HORIZONTAL) {
                outputCtx.translate(maxVideoSize, 0);
                outputCtx.scale(-1, 1);
              }

              if (USE_HAND_CROP) {
                // Bounding box calculations
                let minX = 1, maxX = 0, minY = 1, maxY = 0;
                const leadHand = results.multiHandLandmarks[0];
                for (const pt of leadHand) {
                  minX = Math.min(minX, pt.x);
                  maxX = Math.max(maxX, pt.x);
                  minY = Math.min(minY, pt.y);
                  maxY = Math.max(maxY, pt.y);
                }

                const w = maxX - minX;
                const h = maxY - minY;
                const pad = Math.max(w, h) * 0.4;
                const centerX = minX + w / 2;
                const centerY = minY + h / 2;
                const size = Math.max(w, h) + 2 * pad;

                let cx = centerX - size / 2;
                let cy = centerY - size / 2;
                let cs = size;

                if (cx < 0) cx = 0;
                if (cy < 0) cy = 0;
                if (cx + cs > 1) cs = 1 - cx;
                if (cy + cs > 1) cs = 1 - cy;

                const sx = cx * video.videoWidth;
                const sy = cy * video.videoHeight;
                const sWidth = cs * video.videoWidth;
                const sHeight = cs * video.videoHeight;

                outputCtx.drawImage(
                  video,
                  sx, sy, sWidth, sHeight,
                  0, 0, maxVideoSize, maxVideoSize
                );
              } else {
                outputCtx.drawImage(video, 0, 0, maxVideoSize, maxVideoSize);
              }
              outputCtx.restore();

              const imageData = outputCtx.getImageData(0, 0, maxVideoSize, maxVideoSize);

              service.imageProcessing(imageData).then((processed: any) => {
                if (!processed?.data?.payload) { isProcessing = false; return; }
                const outputCtx2 = tfjsOutputCanvas.getContext('2d');
                if (outputCtx2) {
                  outputCtx2.putImageData(processed.data.payload, 0, 0);
                }
                return service.predict(processed.data.payload);
              }).then((prediction: any) => {
                if (!prediction?.data?.payload) { isProcessing = false; return; }
                if (!active) return;
                const predictedIndex = prediction.data.payload[0];
                if (predictedIndex === undefined) { isProcessing = false; return; }
                const letterValue = LETTERS[predictedIndex];

                // Only process alphabet fallback in spelling mode
                if (activeMode === "spelling") {
                  console.log(`[TFJS Fallback] Letter: ${letterValue}`);
                  handleLetterUpdate(letterValue);
                }
                isProcessing = false;
              }).catch((err) => {
                console.error("Prediction error:", err);
                isProcessing = false;
              });
            } else {
              isProcessing = false;
            }
          } else {
            // No hands
            setDetectedGesture(null);
            handleLetterUpdate('_NOTHING');
          }
        });

        // Start requestAnimationFrame loop
        const detectLoop = async () => {
          if (!active) return;
          const video = videoRef.current;
          if (video && video.readyState >= 2 && !video.paused && video.videoWidth > 0) {
            try {
              await hands.send({ image: video });
            } catch (err) {
              console.error("MediaPipe hands send error:", err);
            }
          }
          requestAnimationFrame(detectLoop);
        };
        requestAnimationFrame(detectLoop);

      } catch (err) {
        console.error("MediaPipe initialization error:", err);
      }
    };

    initializeMediaPipe();

    return () => {
      active = false;
      if (hands) {
        try {
          hands.close();
        } catch (e) {
          console.warn("Error closing MediaPipe hands:", e);
        }
      }
    };
  }, [hasPermission, stream, isModelLoading, activeMode]);

  // Filter Guide Gestures
  const filteredGestures = ALL_GESTURES.filter((g) => {
    const matchesSearch = g.name.toLowerCase().includes(guideSearch.toLowerCase()) ||
      g.desc.toLowerCase().includes(guideSearch.toLowerCase());
    const matchesTab = guideTab === "All" || g.category === guideTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 animate-fade-up">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-3 mb-3">
          <a
            href="/"
            className="p-2 rounded-xl bg-neutral-100 hover:bg-violet-100 border border-neutral-200 hover:border-violet-300 transition-all group"
            title="Go Home"
          >
            <Home className="w-5 h-5 text-neutral-500 group-hover:text-violet-600 transition-colors" />
          </a>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            Advanced Sign Language Translator
          </h1>
        </div>
        <p className="text-base text-text-secondary max-w-2xl mx-auto">
          Translate over 100+ gestures, numbers, and A-Z alphabet in real-time. Switch between direct Gesture recognition and Spelling mode.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="flex justify-center mb-8">
        <div className="bg-neutral-100 p-1 rounded-xl flex gap-1 shadow-inner border border-neutral-200">
          <button
            onClick={() => { setActiveMode("gesture"); handleReset(); }}
            className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${activeMode === "gesture"
                ? "bg-white text-violet-700 shadow-md"
                : "text-neutral-500 hover:text-neutral-800"
              }`}
          >
            <Sparkles className="w-4 h-4" />
            Gesture Translation Mode (100+ Signs)
          </button>
          <button
            onClick={() => { setActiveMode("spelling"); handleReset(); }}
            className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${activeMode === "spelling"
                ? "bg-white text-violet-700 shadow-md"
                : "text-neutral-500 hover:text-neutral-800"
              }`}
          >
            <Hash className="w-4 h-4" />
            Spelling Mode (A-Z Alphabet)
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: Camera Feed & Guide (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Camera Card */}
          <div className="bg-white rounded-2xl border border-border shadow-soft-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-border bg-neutral-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
                <span className="text-sm font-bold text-neutral-700 uppercase tracking-wider">Live Input Feed</span>
              </div>
              <button
                onClick={hasPermission ? handleTurnOffCamera : handleEnableCamera}
                disabled={isModelLoading}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${hasPermission
                    ? "bg-red-50 text-red-600 hover:bg-red-100"
                    : "bg-violet-600 text-white hover:bg-violet-700 shadow-sm"
                  } ${isModelLoading ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {isModelLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> :
                  hasPermission ? <CameraOff className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5" />}
                {hasPermission ? "Turn Off" : "Start Camera"}
              </button>
            </div>

            <div className="relative aspect-video bg-neutral-950 flex items-center justify-center p-2">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{ display: "none" }}
              />
              <canvas
                ref={canvasRef}
                className={`w-full h-full rounded-lg object-cover transition-opacity duration-500 ${hasPermission ? "opacity-100" : "opacity-10"
                  }`}
              />
              <canvas
                ref={outputCanvasRef}
                width={maxVideoSize}
                height={maxVideoSize}
                className="hidden"
              />

              {!hasPermission && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                  <div className="w-16 h-16 bg-neutral-800 rounded-2xl flex items-center justify-center mb-4 border border-neutral-700 shadow-lg text-neutral-400">
                    {error ? <CameraOff className="w-8 h-8 text-red-500" /> : <Camera className="w-8 h-8" />}
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{error || "Camera Connection Required"}</h3>
                  <p className="text-neutral-400 text-sm max-w-sm mb-6">
                    {error || "To begin spelling letters or gesturing phrases, please grant permission to access your webcam."}
                  </p>
                  {!error && !isModelLoading && (
                    <button
                      onClick={handleEnableCamera}
                      className="px-6 py-2.5 bg-white text-black hover:bg-neutral-200 text-sm font-bold rounded-full transition-all shadow-md"
                    >
                      Enable Webcam
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Expanded Guide System */}
          <div className="bg-white rounded-2xl border border-border shadow-soft-lg overflow-hidden">
            <button
              onClick={() => setShowGestureGuide(!showGestureGuide)}
              className="w-full px-5 py-4 border-b border-border bg-neutral-50 flex items-center justify-between hover:bg-neutral-100/50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-violet-600" />
                <span className="text-sm font-bold text-neutral-700 uppercase tracking-wider">
                  Supported Gestures Reference ({ALL_GESTURES.length})
                </span>
              </div>
              <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform duration-300 ${showGestureGuide ? 'rotate-180' : ''}`} />
            </button>

            <div className={`overflow-hidden transition-all duration-500 ${showGestureGuide ? 'max-h-[500px]' : 'max-h-0'}`}>
              <div className="p-4 flex flex-col gap-4">
                {/* Search and Filters */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Search signs, words or definitions..."
                      value={guideSearch}
                      onChange={(e) => setGuideSearch(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-violet-500"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {(["All", "Letters", "Numbers", "Phrases", "Two-Handed"] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setGuideTab(tab)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${guideTab === tab
                            ? "bg-violet-600 text-white"
                            : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                          }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Gesture List Grid */}
                <div className="grid sm:grid-cols-2 gap-2 overflow-y-auto max-h-[300px] pr-1" style={{ scrollbarWidth: 'thin' }}>
                  {filteredGestures.map((g, i) => (
                    <div
                      key={i}
                      className={`flex items-start gap-3 p-3 rounded-xl border text-left transition-all ${detectedGesture?.includes(g.name) || (activeMode === "spelling" && detectedGesture === g.name.replace("Letter ", ""))
                          ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-100'
                          : 'bg-neutral-50/50 border-neutral-100 hover:border-violet-200'
                        }`}
                    >
                      <span className="text-2xl p-2 bg-white rounded-lg shadow-sm border border-neutral-100 flex-shrink-0">{g.emoji}</span>
                      <div className="min-w-0">
                        <p className={`text-xs font-bold leading-snug truncate ${detectedGesture?.includes(g.name) || (activeMode === "spelling" && detectedGesture === g.name.replace("Letter ", ""))
                            ? 'text-emerald-800'
                            : 'text-neutral-800'
                          }`}>{g.name}</p>
                        <p className="text-[11px] text-neutral-500 leading-snug mt-0.5 line-clamp-2">{g.desc}</p>
                      </div>
                    </div>
                  ))}
                  {filteredGestures.length === 0 && (
                    <div className="col-span-2 py-8 text-center text-neutral-400 text-xs">
                      No matching gestures found.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Translation Log (above) & Virtual Visualizer (below) */}
        <div className="lg:col-span-5 flex flex-col gap-6">

          {/* TRANSLATION OUTPUT LOG — ABOVE */}
          <div className="bg-white rounded-2xl border border-border shadow-soft-lg flex-1 flex flex-col overflow-hidden min-h-[380px]">
            <div className="px-5 py-4 border-b border-border bg-neutral-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-neutral-700 uppercase tracking-wider">
                  {showRawLogs ? "📊 Hand Capture Log" : "Live Log"}
                </span>
                <button
                  onClick={() => setShowRawLogs(!showRawLogs)}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-all ${showRawLogs
                      ? "bg-violet-100 border-violet-200 text-violet-700"
                      : "bg-neutral-105 border-neutral-200 text-neutral-600 hover:bg-neutral-200"
                    }`}
                >
                  {showRawLogs ? "View Live Translation" : "View Raw Capture"}
                </button>
              </div>
              <button
                onClick={showRawLogs ? () => { setCalibrationLogs([]); localStorage.removeItem('calibration_logs'); } : () => { handleReset(); localStorage.removeItem('sign_history'); }}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-all"
                title="Clear Logs"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 max-h-[300px]" style={{ scrollbarWidth: 'thin' }}>
              {showRawLogs ? (
                calibrationLogs.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <Hand className="w-12 h-12 text-neutral-300 mb-3" />
                    <p className="text-sm font-semibold text-neutral-700">Waiting for hand detection...</p>
                    <p className="text-xs text-neutral-400 max-w-xs mt-1">
                      Show your hand to the camera to see real-time joint metrics.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2 font-mono text-[11px]">
                    {calibrationLogs.map((log) => (
                      <div key={log.id} className="p-2.5 rounded-lg border border-neutral-100 bg-neutral-50/50 flex flex-col gap-1">
                        <div className="flex items-center justify-between font-bold">
                          <span className="text-neutral-500">{log.time} [{log.mode.toUpperCase()}]</span>
                          <span className={log.result === "No Match" ? "text-neutral-400 font-bold" : "text-emerald-600 font-extrabold"}>
                            {log.result}
                          </span>
                        </div>
                        <div className="text-neutral-600 leading-normal">{log.details}</div>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                <>
                  {signHistory.length === 0 && !buildingWord && !detectedGesture && (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <Hand className="w-12 h-12 text-neutral-300 mb-3 animate-bounce" />
                      <p className="text-sm font-semibold text-neutral-700">Waiting for signs...</p>
                      <p className="text-xs text-neutral-400 max-w-xs mt-1">
                        {activeMode === "gesture"
                          ? "Make gesture signs directly like 👍 Thumbs Up, 🤟 I Love You, or 🏠 Home!"
                          : "Hold letters in spelling mode to build words. Spaced actions trigger auto-complete."
                        }
                      </p>
                    </div>
                  )}

                  {/* Spelt or recognized flow */}
                  {signHistory.length > 0 && (
                    <div className="flex flex-wrap gap-2.5 items-start">
                      {signHistory.map((item, i) => (
                        <button
                          key={i}
                          onClick={() => startAvatarAnimation(item.value)}
                          className={`px-3.5 py-2 rounded-xl text-sm font-bold border transition-all flex items-center gap-1.5 ${item.type === 'text'
                              ? 'bg-neutral-800 border-neutral-700 text-white hover:bg-neutral-700'
                              : item.type === 'spelled'
                                ? 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100'
                                : 'bg-violet-50 border-violet-200 text-violet-800 hover:bg-violet-100'
                            }`}
                          title="Animate this sign"
                        >
                          <span>{item.value}</span>
                          <Play className="w-3 h-3 opacity-60" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Live indicators */}
                  {detectedGesture && (
                    <div className="flex justify-start">
                      <div className="px-4 py-3 rounded-2xl bg-emerald-50 border border-emerald-300 rounded-bl-sm">
                        <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider block mb-1">
                          {activeMode === "gesture" ? "Recognizing Gesture" : "Letter Detected"}
                        </span>
                        <span className="text-xl font-extrabold text-emerald-800">{detectedGesture}</span>
                      </div>
                    </div>
                  )}

                  {buildingWord && (
                    <div className="flex justify-start">
                      <div className="px-4 py-3 rounded-2xl bg-blue-50 border border-blue-200 rounded-bl-sm animate-pulse">
                        <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider block mb-1">Spelling Word...</span>
                        <span className="text-lg font-mono font-extrabold tracking-widest text-blue-800">{buildingWord}</span>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="px-4 py-3 bg-neutral-50 border-t border-border flex items-center justify-between text-[11px] text-neutral-500 font-semibold">
              <div className="flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                <span>MediaPipe 2-Hand Tracker Active</span>
              </div>
              <span>Accuracy: Geometric Robust</span>
            </div>
          </div>

          {/* TEXT TO SIGN / ANIMATOR CARD — BELOW */}
          <div className="bg-white rounded-2xl border border-border shadow-soft-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-border bg-neutral-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-600" />
                <span className="text-sm font-bold text-neutral-700 uppercase tracking-wider">Sign Language Avatar</span>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${avatarIsPlayingState ? "bg-cyan-100 text-cyan-800" : "bg-neutral-100 text-neutral-600"
                }`}>
                {avatarStatus}
              </span>
            </div>

            <div className="flex flex-col items-center p-6 bg-neutral-900">
              <canvas
                ref={avatarCanvasRef}
                width="240"
                height="240"
                className="rounded-xl border border-neutral-800 shadow-inner w-full max-w-[240px]"
              />

              {/* Speed Controls */}
              <div className="flex items-center justify-between w-full mt-4">
                <span className="text-xs text-neutral-400 font-semibold">Speed:</span>
                <div className="flex gap-1.5">
                  {([1200, 800, 500, 300] as const).map((ms) => {
                    const label = ms === 1200 ? "0.5x" : ms === 800 ? "1.0x" : ms === 500 ? "1.5x" : "2.0x";
                    return (
                      <button
                        key={ms}
                        onClick={() => setAvatarSpeed(ms)}
                        className={`px-2 py-1 rounded text-[10px] font-bold border transition-all ${avatarSpeed === ms
                            ? "bg-violet-600 border-violet-500 text-white"
                            : "bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700"
                          }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Reverse Translation Input */}
            <div className="p-4 border-t border-border bg-neutral-50">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendText()}
                  placeholder="Type word to animate avatar..."
                  className="flex-1 px-4 py-2 border border-neutral-200 rounded-lg text-sm bg-white focus:outline-none focus:border-violet-500"
                />
                <button
                  onClick={handleSendText}
                  className="p-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg transition-colors flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}