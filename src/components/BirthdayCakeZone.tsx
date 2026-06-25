"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Flame, Wind, Sparkles, Award } from "lucide-react";
import confetti from "canvas-confetti";

type WindowWithLegacyAudioContext = Window &
  typeof globalThis & {
    webkitAudioContext?: typeof AudioContext;
  };

function FastBirthdayCake({
  isExtinguished,
  isSliced,
}: {
  isExtinguished: boolean;
  isSliced: boolean;
}) {
  const [tilt, setTilt] = useState({ x: -6, y: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      x: -6 - y * 10,
      y: x * 16,
    });
  };

  const candles = [
    { x: 134, y: 94, color: "#b76e79" },
    { x: 162, y: 84, color: "#d4af37" },
    { x: 190, y: 94, color: "#b76e79" },
    { x: 218, y: 84, color: "#d4af37" },
    { x: 246, y: 94, color: "#b76e79" },
  ];

  return (
    <div
      className="relative h-[350px] w-full cursor-grab active:cursor-grabbing"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: -6, y: 0 })}
      aria-label="Interactive birthday cake"
      role="img"
    >
      <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_50%_18%,rgba(255,223,122,0.22),transparent_32%),linear-gradient(180deg,rgba(255,229,236,0.42),rgba(255,255,255,0))]" />
      <motion.svg
        viewBox="0 0 380 340"
        className="relative z-10 h-full w-full drop-shadow-[0_30px_45px_rgba(183,110,121,0.22)]"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateX: tilt.x, rotateY: tilt.y, y: [0, -6, 0] }}
        transition={{
          rotateX: { type: "spring", stiffness: 120, damping: 18 },
          rotateY: { type: "spring", stiffness: 120, damping: 18 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <defs>
          <linearGradient id="plateGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffdf7a" />
            <stop offset="55%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#9d7621" />
          </linearGradient>
          <linearGradient id="cakeCream" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fffdfa" />
            <stop offset="100%" stopColor="#ffe9d8" />
          </linearGradient>
          <linearGradient id="cakePink" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffe5ec" />
            <stop offset="100%" stopColor="#f5a6b7" />
          </linearGradient>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="190" cy="282" rx="140" ry="24" fill="rgba(45,37,39,0.12)" />
        <ellipse cx="190" cy="264" rx="150" ry="28" fill="url(#plateGold)" />
        <ellipse cx="190" cy="257" rx="128" ry="17" fill="rgba(255,255,255,0.35)" />

        <g>
          <rect x="78" y="175" width="224" height="72" rx="30" fill="url(#cakeCream)" />
          <path
            d="M78 194 C108 208 125 178 152 194 C180 211 199 178 228 194 C257 211 277 181 302 194 L302 215 L78 215 Z"
            fill="#ffe5ec"
          />
          <ellipse cx="190" cy="176" rx="112" ry="31" fill="#fffaf3" />
          {[118, 154, 190, 226, 262].map((x, index) => (
            <circle key={x} cx={x} cy="218" r="5" fill={index % 2 ? "#b76e79" : "#d4af37"} opacity="0.9" />
          ))}
        </g>

        <motion.g
          animate={{
            x: isSliced ? 30 : 0,
            y: isSliced ? -18 : 0,
          }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
        >
          <rect x="112" y="120" width="156" height="62" rx="26" fill="url(#cakePink)" />
          <path
            d="M112 137 C130 148 145 125 164 137 C184 150 197 125 216 137 C236 150 250 128 268 137 L268 154 L112 154 Z"
            fill="#fffaf3"
          />
          <ellipse cx="190" cy="121" rx="78" ry="23" fill="#ffeef3" />

          {candles.map((candle) => (
            <g key={`${candle.x}-${candle.y}`}>
              <rect x={candle.x - 4} y={candle.y} width="8" height="34" rx="4" fill={candle.color} />
              <path d={`M${candle.x - 4} ${candle.y + 7} L${candle.x + 4} ${candle.y + 13}`} stroke="#fffaf3" strokeWidth="2" opacity="0.65" />
              <rect x={candle.x - 1} y={candle.y - 5} width="2" height="7" rx="1" fill="#2d2527" />
              <AnimatePresence>
                {!isExtinguished && (
                  <motion.path
                    d={`M${candle.x} ${candle.y - 31} C${candle.x + 18} ${candle.y - 11} ${candle.x + 7} ${candle.y - 2} ${candle.x} ${candle.y - 2} C${candle.x - 9} ${candle.y - 2} ${candle.x - 17} ${candle.y - 12} ${candle.x} ${candle.y - 31} Z`}
                    fill="#ff9f1c"
                    filter="url(#softGlow)"
                    initial={{ opacity: 0, scale: 0.7, transformOrigin: `${candle.x}px ${candle.y}px` }}
                    animate={{ opacity: [0.82, 1, 0.78], scale: [0.92, 1.12, 0.95] }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 0.85, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
              </AnimatePresence>
            </g>
          ))}
        </motion.g>

        <AnimatePresence>
          {isSliced && (
            <motion.g
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.92 }}
            >
              <path d="M128 163 L190 135 L190 217 L128 235 Z" fill="#fff6df" stroke="#d4af37" strokeWidth="3" />
              <path d="M138 178 L180 160" stroke="#f5a6b7" strokeWidth="5" strokeLinecap="round" />
              <path d="M138 204 L180 186" stroke="#f5a6b7" strokeWidth="5" strokeLinecap="round" />
              <text x="152" y="223" fill="#b76e79" fontSize="12" fontWeight="700">
                Love
              </text>
            </motion.g>
          )}
        </AnimatePresence>
      </motion.svg>
    </div>
  );
}

export default function BirthdayCakeZone() {
  const [isExtinguished, setIsExtinguished] = useState(false);
  const [isSliced, setIsSliced] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [showMicPrompt, setShowMicPrompt] = useState(false);
  const [audioStream, setAudioStream] = useState<MediaStream | null>(null);

  // Trigger high performance full-screen confetti
  const triggerConfetti = () => {
    const duration = 4 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#ffe5ec", "#b76e79", "#d4af37"]
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#ffe5ec", "#b76e79", "#d4af37"]
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleBlowOut = () => {
    if (isExtinguished) return;
    setIsExtinguished(true);
    triggerConfetti();
    
    // Stop microphone if it was active
    stopMicrophone();
  };

  const stopMicrophone = () => {
    if (audioStream) {
      audioStream.getTracks().forEach((track) => track.stop());
      setAudioStream(null);
    }
    setMicActive(false);
  };

  const startMicrophone = async () => {
    if (micActive) {
      stopMicrophone();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setAudioStream(stream);
      setMicActive(true);
      setShowMicPrompt(false);

      const AudioContextClass =
        window.AudioContext || (window as WindowWithLegacyAudioContext).webkitAudioContext;
      if (!AudioContextClass) {
        throw new Error("AudioContext is not supported on this device.");
      }
      const audioCtx = new AudioContextClass();
      const analyser = audioCtx.createAnalyser();
      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);
      
      analyser.fftSize = 256;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const detectBlow = () => {
        if (!stream.active) return;
        analyser.getByteFrequencyData(dataArray);

        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const average = sum / bufferLength;

        // Sound intensity threshold to detect blowing/puff of air
        if (average > 68) {
          handleBlowOut();
          audioCtx.close();
        } else {
          requestAnimationFrame(detectBlow);
        }
      };

      requestAnimationFrame(detectBlow);
    } catch (err) {
      console.warn("Microphone access denied or unsupported on this device.", err);
      setShowMicPrompt(true);
      setTimeout(() => setShowMicPrompt(false), 4000);
      setMicActive(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioStream) {
        audioStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [audioStream]);

  return (
    <section id="cake-zone" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-rose-gold dark:text-rose-gold/80 block mb-2">
          Instant Interactive Cake
        </span>
        <h2 className="text-4xl font-serif dark:text-rich-cream">
          Blow Candles &amp; Slice Cake
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto">
          Move over the cake to tilt it, activate the mic to blow out the candles, or slice it to reveal a hidden secret.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center bg-rich-cream/30 dark:bg-zinc-900/10 rounded-3xl p-6 md:p-10 glass-panel border border-rose-gold/10">
        
        {/* Lightweight instant cake column */}
        <div className="relative flex flex-col justify-center items-center rounded-2xl overflow-hidden bg-gradient-to-b from-rose-gold/5 to-transparent p-4 min-h-[360px] select-none">
          <FastBirthdayCake isExtinguished={isExtinguished} isSliced={isSliced} />
          
          <div className="absolute bottom-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/50 dark:bg-black/40 text-[10px] tracking-widest text-rose-gold dark:text-rich-cream/70 uppercase font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-liquid-gold animate-spin" />
            Move to Tilt the Cake
          </div>
        </div>

        {/* Interactive Controls column */}
        <div className="flex flex-col justify-center">
          
          {/* Blowing Status indicator */}
          <div className="mb-6">
            <h3 className="text-xl font-serif mb-2 dark:text-rich-cream flex items-center gap-2">
              <Flame className={`w-5 h-5 ${isExtinguished ? "text-gray-400" : "text-orange-500 animate-pulse-slow"}`} />
              Candle Blowing Zone
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {isExtinguished 
                ? "The flames are extinguished! Happy Birthday Akshara! 🍰🎉"
                : "The procedural candles are lit. Blow into your microphone or use the backup trigger to put them out!"
              }
            </p>
          </div>

          <div className="flex flex-wrap gap-4 mb-8">
            {/* Microphone Activation Button */}
            {!isExtinguished && (
              <button
                onClick={startMicrophone}
                className={`flex items-center gap-2 px-5 py-3 rounded-full cursor-pointer font-medium text-xs tracking-wider uppercase border transition-all duration-300 ${
                  micActive 
                    ? "bg-rose-gold text-rich-cream border-rose-gold animate-pulse" 
                    : "glass-panel hover:bg-rose-gold/10 border-rose-gold/20 text-rose-gold dark:text-rich-cream"
                }`}
              >
                {micActive ? (
                  <>
                    <Mic className="w-4 h-4" />
                    Listening (Blow Now!)
                  </>
                ) : (
                  <>
                    <MicOff className="w-4 h-4" />
                    Use Microphone Blow
                  </>
                )}
              </button>
            )}

            {/* Manual Blow Out Trigger */}
            <button
              onClick={handleBlowOut}
              disabled={isExtinguished}
              className={`flex items-center gap-2 px-5 py-3 rounded-full cursor-pointer font-medium text-xs tracking-wider uppercase border transition-all duration-300 ${
                isExtinguished 
                  ? "bg-gray-200 dark:bg-zinc-800 text-gray-400 border-transparent cursor-not-allowed" 
                  : "bg-gradient-to-r from-rose-gold to-[#d4af37] text-rich-cream border-transparent hover:shadow-lg hover:shadow-rose-gold/20"
              }`}
            >
              <Wind className="w-4 h-4" />
              {isExtinguished ? "Candles Extinguished" : "Blow Out Candles"}
            </button>

            {/* Slice Cake Button */}
            {isExtinguished && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setIsSliced(!isSliced)}
                className="flex items-center gap-2 px-5 py-3 rounded-full cursor-pointer font-medium text-xs tracking-wider uppercase border bg-gradient-to-r from-[#d4af37] via-[#fffbf5] to-[#d4af37] bg-[length:200%_auto] text-rose-gold dark:text-rose-gold-dark border-transparent hover:bg-[position:right_center] transition-all duration-500 font-bold shadow-lg shadow-liquid-gold/20"
              >
                <Award className="w-4 h-4 animate-bounce" />
                {isSliced ? "Close Cake Layers" : "Slice & Reveal Message"}
              </motion.button>
            )}
          </div>

          <AnimatePresence>
            {showMicPrompt && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-3 mb-4 rounded-xl bg-orange-500/10 border border-orange-500/20 text-xs text-orange-600 dark:text-orange-400"
              >
                Microphone blocked or not supported. No worries! You can click the &quot;Blow Out Candles&quot; button to celebrate!
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hidden Message Layer Reveal */}
          <AnimatePresence>
            {isSliced && (
              <motion.div
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: "auto", scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                transition={{ duration: 0.5, cubicBezier: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="p-6 rounded-2xl bg-white/70 dark:bg-zinc-950/70 glass-card border border-rose-gold/20 mt-4 relative">
                  {/* Decorative golden sparkle corner */}
                  <div className="absolute top-3 right-3 text-liquid-gold animate-pulse">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h4 className="font-cursive text-2xl text-rose-gold mb-2">A Secret Message...</h4>
                  <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
                    <strong>Dear Akshara,</strong>
                    <br /><br />
                    Inside this sweet layer is a message of deepest gratitude from your brother. You are the sister I got to choose—the one who shares my laughter, listens to my endless stories, and stands by me through thick and thin. 
                    <br /><br />
                    Our bond is thicker than blood and stronger than time. Thank you for being the most incredible sister and family. I am so lucky to have you in my corner. Happy Birthday!
                  </p>
                  <div className="mt-4 text-[10px] tracking-widest text-[#d4af37] uppercase font-bold text-right">
                    — Your Brother, Always
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
