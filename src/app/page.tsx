"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Sparkles, Heart } from "lucide-react";
import confetti from "canvas-confetti";

import EnvelopeIntro from "@/components/EnvelopeIntro";

const ParticlesBackground = dynamic(() => import("@/components/ParticlesBackground"), {
  ssr: false,
});
const AudioVisualizer = dynamic(() => import("@/components/AudioVisualizer"), {
  ssr: false,
});
const NeumorphicCalendar = dynamic(() => import("@/components/NeumorphicCalendar"));
const MultilingualMarquee = dynamic(() => import("@/components/MultilingualMarquee"));
const BirthdayCakeZone = dynamic(() => import("@/components/BirthdayCakeZone"));
const MemoryGallery = dynamic(() => import("@/components/MemoryGallery"));
const QuotesWall = dynamic(() => import("@/components/QuotesWall"));
const InteractiveGift = dynamic(() => import("@/components/InteractiveGift"));
const Guestbook = dynamic(() => import("@/components/Guestbook"));

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showCelebrationSections, setShowCelebrationSections] = useState(false);
  const hasPlayedEntranceConfetti = useRef(false);

  // Sync dark mode class with root html element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    if (!isOpened || hasPlayedEntranceConfetti.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    hasPlayedEntranceConfetti.current = true;

    const colors = ["#ffe5ec", "#ffcad4", "#b76e79", "#d4af37", "#ffdf7a", "#ffffff"];
    const cornerBursts = [
      { origin: { x: 0, y: 0 }, angle: 45 },
      { origin: { x: 1, y: 0 }, angle: 135 },
      { origin: { x: 0, y: 1 }, angle: 315 },
      { origin: { x: 1, y: 1 }, angle: 225 },
    ];

    const fireCornerCannons = () => {
      cornerBursts.forEach((burst) => {
        confetti({
          ...burst,
          particleCount: 72,
          spread: 62,
          startVelocity: 48,
          gravity: 0.82,
          drift: burst.origin.x === 0 ? 0.6 : -0.6,
          ticks: 240,
          scalar: 0.95,
          colors,
          shapes: ["square"],
        });
      });
    };

    fireCornerCannons();
    const secondPop = window.setTimeout(fireCornerCannons, 450);
    const goldenRain = window.setTimeout(() => {
      confetti({
        particleCount: 90,
        spread: 95,
        startVelocity: 32,
        origin: { x: 0.5, y: 0 },
        gravity: 0.7,
        ticks: 260,
        scalar: 0.8,
        colors,
        shapes: ["square", "circle"],
      });
    }, 900);

    return () => {
      window.clearTimeout(secondPop);
      window.clearTimeout(goldenRain);
    };
  }, [isOpened]);

  useEffect(() => {
    if (!isOpened) {
      setShowCelebrationSections(false);
      return;
    }

    const sectionsTimer = window.setTimeout(() => {
      setShowCelebrationSections(true);
    }, 450);

    return () => window.clearTimeout(sectionsTimer);
  }, [isOpened]);

  // Handle envelope opened complete
  const handleOpenComplete = () => {
    setIsOpened(true);
  };

  // Main Page transition mask variants
  const pageVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 1.2, cubicBezier: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <div className="relative min-h-screen bg-rich-cream dark:bg-[#0c0809] transition-colors duration-500 overflow-x-hidden selection:bg-rose-gold/20">
      
      {/* 1. Landing Phase: Envelope Wax Seal Intro */}
      <AnimatePresence>
        {!isOpened && (
          <EnvelopeIntro onOpenComplete={handleOpenComplete} />
        )}
      </AnimatePresence>

      {/* 2. Celebration Phase (Main Website Layout) */}
      {isOpened && (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={pageVariants}
          className="relative w-full z-20"
        >
          {/* Canvas Balloons and Bokeh Light Background */}
          <ParticlesBackground />

          {/* Floating Audio visualizer controller (corner) */}
          <AudioVisualizer isPlayingActive={isOpened} />

          {/* Premium Floating Glass Header / Navbar */}
          <header className="sticky top-0 left-0 right-0 z-40 px-4 md:px-8 py-4">
            <nav className="max-w-6xl mx-auto rounded-full px-5 py-3 glass-panel border border-rose-gold/15 flex items-center justify-between shadow-sm">
              {/* Logo / Ribbon Motif */}
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-gold fill-rose-gold/20" />
                <span className="font-serif text-sm tracking-[0.2em] font-bold text-rose-gold dark:text-rich-cream uppercase">
                  Sisterhood
                </span>
              </div>

              {/* Quick Jump Anchors */}
              <div className="hidden md:flex items-center gap-6 text-[10px] uppercase font-bold tracking-widest text-gray-500 dark:text-gray-400">
                <a href="#time-capsule" className="hover:text-rose-gold transition-colors">Capsule</a>
                <a href="#cake-zone" className="hover:text-rose-gold transition-colors">Cake</a>
                <a href="#memory-gallery" className="hover:text-rose-gold transition-colors">Gallery</a>
                <a href="#guestbook" className="hover:text-rose-gold transition-colors">Wishes</a>
              </div>

              {/* Minimal Dark Mode switch */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full cursor-pointer hover:bg-rose-gold/10 text-rose-gold dark:text-[#ffdf7a] border border-rose-gold/10 transition-colors focus:outline-none"
                aria-label="Toggle Dark Mode"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            </nav>
          </header>

          <main className="relative w-full">
            
            {/* Cinematic Hero typography Section */}
            <section className="min-h-[85vh] flex flex-col justify-center items-center px-4 text-center max-w-4xl mx-auto relative select-none">
              
              {/* Top floating motif */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-gold/10 dark:bg-rose-gold/20 text-[10px] tracking-widest text-rose-gold dark:text-[#ffcaad] uppercase font-bold mb-6"
              >
                <Sparkles className="w-3.5 h-3.5 text-liquid-gold animate-bounce" />
                A Celebration of Chosen Family
              </motion.div>

              {/* Heading Text Reveal Mask */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1.0, cubicBezier: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden mb-4"
              >
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-gray-900 dark:text-rich-cream leading-tight tracking-wide">
                  Happy Birthday to my
                  <br />
                  <span className="italic font-normal font-sans text-rose-gold dark:text-[#ffe5ec] opacity-90">Sister from Another</span> Mother!
                </h1>
              </motion.div>

              {/* Giant Name Fluid typography reveal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 1.2, cubicBezier: [0.16, 1, 0.3, 1] }}
                className="mb-8"
              >
                <h2 className="text-6xl sm:text-7xl md:text-8xl font-serif font-bold text-liquid-gold tracking-widest uppercase text-liquid-gold select-none">
                  Akshara
                </h2>
              </motion.div>

              {/* Sweet supporting description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.75 }}
                transition={{ delay: 1.1, duration: 1 }}
                className="text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-lg leading-relaxed mb-12 font-medium"
              >
                &quot;Not of my blood, but bonded closer by laughter, shared silences, and infinite choices. Today, your brother celebrates the day you blessed this world.&quot;
              </motion.p>

              {/* Scrolling chevron indicator */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="absolute bottom-6 flex flex-col items-center gap-1 opacity-50 cursor-pointer"
                onClick={() => {
                  document.getElementById("time-capsule")?.scrollIntoView();
                }}
              >
                <span className="text-[9px] uppercase tracking-widest font-bold text-rose-gold dark:text-rich-cream">
                  Scroll to Celebrate
                </span>
                <div className="w-1.5 h-1.5 border-r border-b border-rose-gold dark:border-rich-cream rotate-45 mt-1" />
              </motion.div>

            </section>

            {showCelebrationSections && (
              <>
                {/* 3. Neumorphic Calendar & Dynamic Countdown */}
                <NeumorphicCalendar />

                {/* 4. Multilingual Horizontal Infinite Scroll */}
                <MultilingualMarquee />

                {/* 5. Cake & Blowing candles zone */}
                <BirthdayCakeZone />

                {/* 6. Polaroid Memory Grid Gallery */}
                <MemoryGallery />

                {/* 7. Glassmorphic Quotes wall */}
                <QuotesWall />

                {/* 8. Floating Surprise Gift Box Letter */}
                <InteractiveGift />

                {/* 9. Guestbook Corkboard Board */}
                <Guestbook />
              </>
            )}

          </main>

          {/* Premium footer */}
          <footer className="w-full py-16 px-4 border-t border-rose-gold/10 text-center select-none bg-gradient-to-t from-rose-gold/[0.02] to-transparent">
            <div className="max-w-6xl mx-auto flex flex-col items-center gap-4">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-gold fill-rose-gold" />
                <span className="font-serif text-sm tracking-widest font-bold text-rose-gold dark:text-[#ffcaad] uppercase">
                  Akshara • 2026
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Designed with infinite sibling love &amp; code by her brother.
              </p>
              <div className="text-[9px] uppercase tracking-widest text-[#d4af37] font-semibold mt-2">
                Sister from another mother • Chosen Family Always
              </div>
            </div>
          </footer>

        </motion.div>
      )}

    </div>
  );
}
