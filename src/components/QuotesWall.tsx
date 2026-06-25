"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Heart, Sparkles } from "lucide-react";

interface QuoteItem {
  id: number;
  text: string;
  author: string;
}

const BROTHER_SISTER_QUOTES: QuoteItem[] = [
  {
    id: 1,
    text: "Blood makes us related, but loyalty, laughter, and choice make us family. You are the sister of my soul, Akshara. A constant anchor in this wild world.",
    author: "Chosen Sibling Sincerity",
  },
  {
    id: 2,
    text: "A sister from another mother is the universe's way of proving that family isn't just about where you start, but who walks beside you through every storm and sunset.",
    author: "Soul Kinship",
  },
  {
    id: 3,
    text: "There is no bond quite like a brother and sister chosen by heart. A constant shield, a shared laughter, and a lifetime promise to always have each other's back.",
    author: "Unwavering Sibling Promise",
  },
  {
    id: 4,
    text: "We don't share the same bloodline, but we share the same memories, the same jokes, and the same absolute certainty that we will never face this life alone.",
    author: "Family by Choice",
  },
];

export default function QuotesWall() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 35,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] 
      }
    },
  };

  return (
    <section id="quotes-wall" className="py-24 px-4 bg-gradient-to-b from-transparent via-rose-gold/[0.02] to-transparent relative overflow-hidden">
      
      {/* Abstract light particles behind frosted cards */}
      <div className="absolute top-[20%] left-[10%] w-[35vw] h-[35vw] rounded-full bg-pastel-pink/15 dark:bg-rose-gold/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-liquid-gold/10 dark:bg-liquid-gold/5 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-rose-gold dark:text-rose-gold/80 block mb-2">
            Chosen Family Sincerity
          </span>
          <h2 className="text-4xl font-serif dark:text-rich-cream">
            Soul Sibling Quotes Wall
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto">
            Celebrating the unique, unbreakable bond of a brother and a sister who were brought together not by blood, but by choice.
          </p>
        </div>

        {/* Scroll Reveal Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-6 md:gap-8"
        >
          {BROTHER_SISTER_QUOTES.map((quote) => (
            <motion.div
              key={quote.id}
              variants={cardVariants}
              className="p-8 rounded-3xl glass-panel relative overflow-hidden flex flex-col justify-between min-h-[220px]"
            >
              {/* Backlight glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-rose-gold/10 to-transparent blur-md pointer-events-none" />

              {/* Quote Icon */}
              <div className="text-rose-gold/30 dark:text-rose-gold/20 mb-4 self-start">
                <Quote className="w-8 h-8 transform rotate-180" />
              </div>

              {/* Quote Content */}
              <blockquote className="text-sm md:text-base font-serif italic text-gray-700 dark:text-rich-cream leading-relaxed mb-6">
                "{quote.text}"
              </blockquote>

              {/* Author Footer */}
              <div className="flex items-center justify-between border-t border-rose-gold/10 pt-4 mt-auto">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-rose-gold fill-rose-gold/20" />
                  <span className="text-[10px] tracking-wider uppercase font-bold text-gray-400">
                    {quote.author}
                  </span>
                </div>
                <div className="text-liquid-gold flex items-center justify-center">
                  <Sparkles className="w-4 h-4 animate-spin-slow" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
