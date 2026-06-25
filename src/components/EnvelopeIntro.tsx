"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

interface EnvelopeIntroProps {
  onOpenComplete: () => void;
}

export default function EnvelopeIntro({ onOpenComplete }: EnvelopeIntroProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isBroken, setIsBroken] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const handleSealClick = async () => {
    if (isBroken) return;
    setIsBroken(true);
    
    // Stage 1: Break seal (0.6s)
    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsOpened(true);
    
    // Stage 2: Open flap (0.8s)
    await new Promise((resolve) => setTimeout(resolve, 800));
    setShowLetter(true);
    
    // Stage 3: Slide out letter & finish transition (2s)
    await new Promise((resolve) => setTimeout(resolve, 2000));
    onOpenComplete();
  };

  // Envelope flap animation
  const flapVariants = {
    closed: {
      rotateX: 0,
      transition: { duration: 0.6, ease: "easeInOut" },
    },
    opened: {
      rotateX: 180,
      zIndex: 10,
      transition: { duration: 0.8, ease: "easeInOut" },
    },
  };

  // Letter sliding animation
  const letterVariants = {
    hidden: {
      y: 0,
      opacity: 0,
      scale: 0.9,
    },
    visible: {
      y: "-65%",
      opacity: 1,
      scale: 1.05,
      transition: { duration: 1.2, cubicBezier: [0.16, 1, 0.3, 1] },
    },
  };

  // Heading reveal text-reveal variants
  const wordVariants = {
    hidden: { y: "100%" },
    visible: {
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-rich-cream dark:bg-[#0c0809] overflow-hidden select-none">
      
      {/* Background Decorative Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full border border-rose-gold/10 dark:border-rose-gold/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full border border-rose-gold/20 dark:border-rose-gold/10 pointer-events-none" />

      <div className="relative w-full max-w-lg px-6 flex flex-col items-center justify-center">
        
        {/* Typographic Mask Reveal */}
        <AnimatePresence>
          {!isOpened && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -40, transition: { duration: 0.5 } }}
              className="text-center mb-16 z-20"
            >
              <div className="overflow-hidden mb-2">
                <motion.span
                  variants={wordVariants}
                  className="block text-xs uppercase tracking-[0.25em] font-medium text-rose-gold dark:text-rose-gold/80"
                >
                  Chosen Family • Sisterhood
                </motion.span>
              </div>
              <div className="overflow-hidden mb-4">
                <motion.h1
                  variants={wordVariants}
                  className="text-3xl md:text-4xl font-serif leading-tight dark:text-rich-cream"
                >
                  A Message from Your Brother
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.p
                  variants={wordVariants}
                  className="text-sm text-gray-500 dark:text-gray-400 italic max-w-sm mx-auto"
                >
                  &quot;Akshara, you are the sister I got to choose. Click the wax seal to unlock the memory vault.&quot;
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3D Envelope Container */}
        <div 
          className="relative w-full h-[300px] flex items-end justify-center"
          style={{ perspective: "1500px" }}
        >
          {/* Main Envelope Body */}
          <motion.div 
            animate={isOpened ? { y: 40, scale: 0.95 } : { y: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="relative w-[340px] md:w-[380px] h-[220px] bg-pastel-pink dark:bg-[#1f1618] rounded-b-xl border border-rose-gold/20 shadow-2xl z-20"
            style={{ transformStyle: "preserve-3d" }}
          >
            
            {/* The Letter inside Envelope */}
            <motion.div
              variants={letterVariants}
              initial="hidden"
              animate={showLetter ? "visible" : "hidden"}
              className="absolute left-4 right-4 top-2 h-[220px] bg-rich-cream dark:bg-[#2a1d20] border border-rose-gold/30 rounded-lg p-6 shadow-lg z-10 flex flex-col items-center justify-center text-center"
            >
              <Heart className="w-8 h-8 text-rose-gold animate-pulse mb-3" />
              <h2 className="font-cursive text-3xl text-rose-gold dark:text-[#ffcaad] mb-2">Happy Birthday</h2>
              <h3 className="font-serif text-xl font-bold text-gray-800 dark:text-rich-cream mb-2 tracking-wide">
                Akshara!
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans px-2">
                &quot;Not of my blood, but closer than anyone ever could be. Today is a celebration of the day you blessed this world.&quot;
              </p>
              <div className="mt-4 text-[10px] uppercase tracking-widest text-rose-gold/70 font-semibold animate-pulse">
                Unveiling Celebration...
              </div>
            </motion.div>

            {/* Back Flaps (SVG overlay of side and bottom folds to create standard envelope pocket) */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none z-30" 
              viewBox="0 0 380 220" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Left fold */}
              <path d="M0 0 L190 110 L0 220 Z" fill="var(--color-pastel-pink-hover)" className="fill-pastel-pink-hover dark:fill-[#1e1315]" opacity="0.95"/>
              {/* Right fold */}
              <path d="M380 0 L190 110 L380 220 Z" fill="var(--color-pastel-pink-hover)" className="fill-pastel-pink-hover dark:fill-[#1e1315]" opacity="0.95"/>
              {/* Bottom fold */}
              <path d="M0 220 L190 100 L380 220 Z" fill="var(--color-pastel-pink)" className="fill-pastel-pink dark:fill-[#180f11]" opacity="0.98" stroke="rgba(183, 110, 121, 0.15)" strokeWidth="1"/>
            </svg>

            {/* Top Flap (Rotates on Open) */}
            <motion.div
              variants={flapVariants}
              initial="closed"
              animate={isOpened ? "opened" : "closed"}
              className="absolute top-0 left-0 w-full origin-top z-40"
              style={{ 
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden"
              }}
            >
              <svg 
                className="w-full drop-shadow-md" 
                viewBox="0 0 380 110" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  d="M0 0 L190 110 L380 0 Z" 
                  fill="var(--color-pastel-pink)"
                  className="fill-pastel-pink dark:fill-[#1c1214]"
                  stroke="rgba(183, 110, 121, 0.2)" 
                  strokeWidth="1.5"
                />
              </svg>
            </motion.div>

            {/* Glowing Wax Seal Button */}
            {!showLetter && (
              <div className="absolute top-[90px] left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
                <motion.button
                  onClick={handleSealClick}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  animate={isBroken ? {} : { y: [-3, 3] }}
                  transition={isBroken ? {} : { repeat: Infinity, repeatType: "reverse", duration: 1.5 }}
                  className="relative w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-[#d4af37] via-[#f3e5ab] to-[#aa7c11] border border-liquid-gold shadow-lg shadow-rose-gold/20 cursor-pointer focus:outline-none"
                >
                  <AnimatePresence>
                    {isBroken ? (
                      // Cracked Split Animation
                      <motion.div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <motion.div 
                          initial={{ x: 0, opacity: 1 }}
                          animate={{ x: -25, rotate: -20, opacity: 0 }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="absolute left-0 w-1/2 h-full bg-[#d4af37] rounded-l-full flex items-center justify-end overflow-hidden border-r border-[#8f7012]"
                        >
                          <span className="font-serif text-xl font-bold pr-1 text-rich-cream">A</span>
                        </motion.div>
                        <motion.div 
                          initial={{ x: 0, opacity: 1 }}
                          animate={{ x: 25, rotate: 20, opacity: 0 }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="absolute right-0 w-1/2 h-full bg-[#d4af37] rounded-r-full flex items-center justify-start overflow-hidden"
                        >
                          <span className="font-serif text-xl font-bold pl-1 text-rich-cream">K</span>
                        </motion.div>
                      </motion.div>
                    ) : (
                      // Unopened Seal Glow
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center justify-center flex-col"
                      >
                        <Heart className="w-5 h-5 text-rich-cream fill-rich-cream" />
                        <span className="text-[7px] font-sans font-bold text-amber-950 uppercase tracking-widest mt-1">OPEN</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Pulsing Outer Gold Rings */}
                  {!isBroken && (
                    <motion.div 
                      animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0, 0.4] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="absolute -inset-2 rounded-full border border-[#f3e5ab]/40 pointer-events-none"
                    />
                  )}
                </motion.button>
              </div>
            )}

          </motion.div>
        </div>

      </div>
    </div>
  );
}
