"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Heart } from "lucide-react";
import confetti from "canvas-confetti";

export default function InteractiveGift() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExploding, setIsExploding] = useState(false);

  const handleOpenGift = () => {
    if (isOpen) return;
    setIsExploding(true);

    // Blast custom golden starry confetti on explosion
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#d4af37", "#ffe5ec", "#b76e79"]
    });

    setTimeout(() => {
      setIsOpen(true);
      setIsExploding(false);
    }, 600);
  };

  const handleCloseGift = () => {
    setIsOpen(false);
  };

  return (
    <section id="interactive-gift" className="py-24 px-4 max-w-6xl mx-auto text-center">
      
      <div className="mb-12">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-rose-gold dark:text-rose-gold/80 block mb-2">
          Special Surprise
        </span>
        <h2 className="text-4xl font-serif dark:text-rich-cream">
          Unwrap Your Special Gift
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto">
          Click the floating 3D-look gift box below to unwrap a deeply personal surprise prepared by your brother.
        </p>
      </div>

      {/* Floating Gift Box Trigger */}
      <div className="h-[240px] flex items-center justify-center relative">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                y: [-8, 8],
                rotate: [-1, 1],
              }}
              exit={{ 
                scale: 0.5, 
                opacity: 0,
                y: -100,
                transition: { duration: 0.5 }
              }}
              transition={{
                y: {
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 2.2,
                  ease: "easeInOut"
                },
                rotate: {
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 3,
                  ease: "easeInOut"
                }
              }}
              className="relative cursor-pointer select-none"
              onClick={handleOpenGift}
            >
              
              {/* Box Lid Animation on Tap/Explosion */}
              <motion.div 
                animate={isExploding ? { y: -80, rotate: 25, opacity: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="absolute -top-7 -left-1 w-[122px] h-10 bg-rose-gold dark:bg-rose-gold-dark rounded-t-lg z-20 shadow-md border-b-2 border-amber-950/20 flex items-center justify-center"
              >
                {/* Horizontal Gold Ribbon on Lid */}
                <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-5 bg-gradient-to-r from-[#d4af37] via-[#ffdf7a] to-[#aa7c11]" />
                
                {/* Gold Bow on Lid */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex gap-1">
                  <div className="w-6 h-4 border-2 border-liquid-gold rounded-full bg-liquid-gold/20 origin-right -rotate-12" />
                  <div className="w-6 h-4 border-2 border-liquid-gold rounded-full bg-liquid-gold/20 origin-left rotate-12" />
                </div>
              </motion.div>

              {/* Box Body */}
              <motion.div 
                animate={isExploding ? { scaleY: 0.7, opacity: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="w-[120px] h-[100px] bg-pastel-pink dark:bg-[#1a1315] rounded-b-xl border border-rose-gold/20 shadow-2xl relative z-10 flex items-center justify-center"
              >
                {/* Vertical Ribbon */}
                <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 bg-gradient-to-b from-[#d4af37] via-[#ffdf7a] to-[#aa7c11] z-10" />
                
                {/* Ribbon Sparkle */}
                <Sparkles className="w-5 h-5 text-rich-cream z-20 animate-pulse-slow" />
              </motion.div>

              {/* Outer Golden Aura Ring */}
              <motion.div 
                animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -inset-6 rounded-full border border-liquid-gold/30 pointer-events-none"
              />

              <span className="block mt-6 text-[10px] tracking-widest text-rose-gold font-bold uppercase animate-pulse">
                Click to Open
              </span>

            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* parchment letter Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ duration: 0.6, cubicBezier: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-[#fcf8f2] dark:bg-[#201917] rounded-3xl p-6 md:p-10 shadow-2xl border border-[#d4af37]/30 max-h-[85vh] overflow-y-auto no-scrollbar select-text text-left"
            >
              
              {/* Close Button */}
              <button
                onClick={handleCloseGift}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-rose-gold/10 text-rose-gold dark:text-rich-cream border border-rose-gold/10 hover:border-rose-gold/30 transition-all cursor-pointer focus:outline-none z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Decorative Ribbon Header */}
              <div className="flex flex-col items-center justify-center text-center pb-6 border-b border-[#d4af37]/20 mb-6">
                <Heart className="w-8 h-8 text-rose-gold fill-rose-gold/20 mb-2 animate-pulse" />
                <h3 className="font-serif text-lg tracking-widest uppercase font-bold text-rose-gold dark:text-[#ffcaad]">
                  Chosen Sibling Scroll
                </h3>
                <span className="text-[9px] uppercase tracking-wider text-[#d4af37] font-semibold mt-1">
                  A letter from your Brother
                </span>
              </div>

              {/* Scroll Content (Parchment Handwriting styling) */}
              <div className="font-cursive text-2xl md:text-3xl text-amber-950 dark:text-orange-200 leading-relaxed md:leading-loose px-2 md:px-6">
                <p className="mb-4">My dearest sister Akshara,</p>
                
                <p className="mb-6 indent-8">
                  Today is a beautiful day, because it marks the birth of one of the most incredibly important people in my life. We do not share the same blood, but the universe knew exactly what it was doing when it brought us together. You are my sister in every single way that counts.
                </p>
                
                <p className="mb-6 indent-8">
                  Thank you for being the one who shares my laughs, listens to my endless thoughts, and stands beside me in tough times. Your constant support and sibling love have filled my life with so much light. No matter where our paths lead, I promise to always be your brother, your shield, and your constant support.
                </p>
                
                <p className="mb-8 indent-8">
                  May this year bring you all the infinite joy, success, and beautiful moments you deserve. Happy Birthday, Akshara!
                </p>
                
                <p className="text-right pr-6 leading-none">With all my love,</p>
                <p className="text-right pr-6 font-serif text-base tracking-widest uppercase font-bold text-[#d4af37] mt-3">
                  Your Brother
                </p>
              </div>

              {/* Decorative ribbon bottom */}
              <div className="flex items-center justify-center gap-2 border-t border-[#d4af37]/20 pt-6 mt-8">
                <Sparkles className="w-4 h-4 text-liquid-gold" />
                <span className="text-[8px] uppercase tracking-widest text-[#d4af37] font-bold">
                  Akshara&apos;s Birthday Vault • 2026
                </span>
                <Sparkles className="w-4 h-4 text-liquid-gold" />
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
