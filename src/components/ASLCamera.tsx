'use client';

import { useRef, useEffect, useState } from 'react';

export default function ASLCamera() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [detectedText, setDetectedText] = useState('');
  const [worker, setWorker] = useState<Worker | null>(null);

  // 1. Load the Web Worker
  useEffect(() => {
    const aslWorker = new Worker('/js/worker.js');
    setWorker(aslWorker);

    // Listen for the generic 'load' success message
    aslWorker.onmessage = (e) => {
      if (e.data.msg === 'load') {
        console.log('Model and OpenCV loaded successfully!');
      }
    };

    // Tell the worker to load the model and OpenCV immediately
    aslWorker.postMessage({ msg: 'load' });

    return () => aslWorker.terminate();
  }, []);

  // 2. Start the Webcam
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      } catch (err) {
        console.error("Camera access denied:", err);
      }
    };
    startCamera();
  }, []);

  // 3. The Video Loop (2-step worker flow)
  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    let isProcessing = false;

    const processFrame = async () => {
      if (!videoRef.current || !canvasRef.current || !ctx || !worker || isProcessing) {
        requestAnimationFrame(processFrame);
        return;
      }

      isProcessing = true;

      // Draw the video to hidden canvas
      ctx.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
      const rawImageData = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height);

      try {
        // --- STEP A: Send raw image to worker for OpenCV processing ---
        const processedImageData = await new Promise<ImageData>((resolve) => {
          const handler = (e: MessageEvent) => {
            if (e.data.msg === 'imageProcessing') {
              worker.removeEventListener('message', handler);
              resolve(e.data.payload); // Returns the cleaned ImageData
            }
          };
          worker.addEventListener('message', handler);
          worker.postMessage({ msg: 'imageProcessing', payload: rawImageData });
        });

        // --- STEP B: Send processed image to worker for AI prediction ---
        const letterIndex = await new Promise<number>((resolve) => {
          const handler = (e: MessageEvent) => {
            if (e.data.msg === 'predict') {
              worker.removeEventListener('message', handler);
              // dataSync() returns a TypedArray, we want the first index
              resolve(e.data.payload[0]); 
            }
          };
          worker.addEventListener('message', handler);
          worker.postMessage({ msg: 'predict', payload: processedImageData });
        });

        // --- STEP C: Map the index (0-25) to A-Z ---
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const predictedLetter = alphabet[letterIndex];
        
        if (predictedLetter) {
          setDetectedText((prev) => prev + predictedLetter);
        }

      } catch (error) {
        console.error("Error in detection pipeline:", error);
      }

      isProcessing = false;
      requestAnimationFrame(processFrame);
    };

    if (worker) {
      requestAnimationFrame(processFrame);
    }
  }, [worker]);

  return (
    <div className="flex flex-col items-center gap-4">
      <video ref={videoRef} className="w-full max-w-md rounded-lg border-2 border-gray-300" />
      
      {/* Set canvas to 224x224 because that's usually what ASL models expect */}
      <canvas ref={canvasRef} width="224" height="224" className="hidden" />

      <div className="mt-4 p-6 bg-gray-100 rounded-lg min-h-[80px] min-w-[300px] text-center shadow-md">
        <p className="text-2xl font-bold text-gray-800 break-all">
          {detectedText || "Waiting for signs..."}
        </p>
      </div>
    </div>
  );
}