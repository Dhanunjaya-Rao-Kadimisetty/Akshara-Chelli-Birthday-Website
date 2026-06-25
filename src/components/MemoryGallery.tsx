"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, ImagePlus, Camera } from "lucide-react";

interface PolaroidItem {
  id: number;
  title: string;
  caption: string;
  imgSrc: string;
  rotate: string;
  imageClassName?: string;
}

// ─────────────────────────────────────────────────────────────
// 📸 TO ADD YOUR OWN PHOTOS:
//   1. Drop any image file into the /public/images/ folder
//   2. Add a new entry below with the filename as `imgSrc`
//   3. Write your own personal title & caption
//   Example: { id: 5, imgSrc: "/images/my-photo.jpg", title: "...", caption: "..." }
// ─────────────────────────────────────────────────────────────

const MEMORIES: PolaroidItem[] = [
  {
    id: 1,
    title: "The First Smile",
    caption: "One simple photo, but it holds the warmth of having a sister who makes ordinary days feel special.",
    imgSrc: "/images/photo1.jpeg",
    rotate: "-rotate-2",
    imageClassName: "object-contain bg-black",
  },
  {
    id: 2,
    title: "My Partner In Laughs",
    caption: "This memory is for all the silly jokes, random talks, and tiny moments that became precious because you were there.",
    imgSrc: "/images/photo2.png",
    rotate: "rotate-1",
    imageClassName: "object-contain bg-black",
  },
  {
    id: 3,
    title: "Chosen Sister",
    caption: "Not every bond needs the same blood. Some people become family by love, trust, and the way they stay close to your heart.",
    imgSrc: "/images/photo3.jpeg",
    rotate: "-rotate-1",
    imageClassName: "object-contain bg-black",
  },
  {
    id: 4,
    title: "Forever Akshara",
    caption: "A birthday memory for the sister who deserves happiness, success, and a year filled with beautiful surprises.",
    imgSrc: "/images/photo4.jpg",
    rotate: "rotate-2",
    imageClassName: "object-contain bg-black",
  },
  {
    id: 5,
    title: "Chelli Birthday Celebration",
    caption: "A birthday memory for the sister and me. Without asking anything to you but you fullfilling my all the dreams one by one. Thankyou so much and also i am wish i am also fullfill all your dreams as your non-brother.",
    imgSrc: "/images/photo5.jpeg",
    rotate: "rotate-2",
    imageClassName: "object-contain bg-black",
  },
  {
    id: 6,
    title: "Chelli Birthday Celebration photo",
    caption: "I'm very lucky becuase you are my sister & also i don't ask my wish but you fullfilled my wish. Thankyou so much for that & also i'm wish you all the best in your life & also i'm wish you all the happiness in your life.",
    imgSrc: "/images/photo6.jpeg",
    rotate: "rotate-2",
    imageClassName: "object-contain bg-black",
  },
   {
    id: 7,
    title: "Chelli Birthday Celebration photo",
    caption: "Chelli,i'm introvert ra😅& i didn't express my love in public & also i didn't like this at all seeing & this is the 1st time happend in my life so,shy & new feeling to me so i didn't like at the time maa.But my blessings always there with you & i'm always behind with you maa.i'm only sharing my feelings & my issues to you but you never shared.So,please share with me also maa.i'm also your brother but non-blood only.& i will try my best to erash it.please share with me maa.",
    imgSrc: "/images/photo7.jpeg",
    rotate: "rotate-2",
    imageClassName: "object-contain bg-black",
  },
  {
    id: 8,
    title: "Chelli Birthday Gift",
    caption: "Chelli i know this is small gift from my side to you & also compared with your brother this is not good also. but you feel happy for my gift. Cheli i given this gift from my expenses & my money maa i'm really thank you for accepting my wishes & my makes me happy at the day & also in my entire life i'm never forget the day.Thank You so much maa.Love you maa.",
    imgSrc: "/images/photo8.jpeg",
    rotate: "rotate-2",
    imageClassName: "object-contain bg-black",
  },
  {
    id: 9,
    title: "Chelli Birthday Celebration Memory",
    caption: "Chelli, I wished for this photo will be taken atleast the day which we celebrate the rakhi but you fullfilled my wish at your bday onwards & before the aug28th also & without asking you.I'm really thank you for that & also i'm wish you all the best in your life & also i'm wish you all the happiness in your life.",
    imgSrc: "/images/photo9.jpeg",
    rotate: "rotate-2",
    imageClassName: "object-contain bg-black",
  },
];

function PolaroidCard({ item, index }: { item: PolaroidItem; index: number }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: -3 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => setIsFlipped(!isFlipped)}
      className={`relative cursor-pointer select-none w-full ${item.rotate} hover:rotate-0 transition-all duration-500`}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full rounded-2xl bg-rich-cream dark:bg-[#1a1315] shadow-xl border border-rose-gold/10 p-4 pb-10 min-h-[300px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* ── FRONT: Polaroid photo ── */}
        <div
          className="absolute inset-4 pb-12 flex flex-col"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Photo frame */}
          <div className="relative flex-grow rounded-lg overflow-hidden bg-gradient-to-br from-rose-gold/10 via-pastel-pink/20 to-liquid-gold/10 dark:from-rose-gold/5 dark:via-rose-gold/10 dark:to-liquid-gold/5 border border-rose-gold/10 flex items-center justify-center min-h-[200px]">
            
            {!imageError ? (
              <>
                {/* Actual photo */}
                <img
                  src={item.imgSrc}
                  alt={item.title}
                  loading="lazy"
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                  className={`w-full h-full ${item.imageClassName ?? "object-cover"} transition-opacity duration-500 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
                />
                {/* Loading shimmer */}
                {!imageLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <motion.div
                      animate={{ scale: [0.9, 1.05, 0.9], opacity: [0.5, 1, 0.5] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <Camera className="w-10 h-10 text-rose-gold/40" />
                    </motion.div>
                    <span className="text-[9px] uppercase tracking-widest text-rose-gold/40 font-bold">
                      Add your photo here
                    </span>
                  </div>
                )}
              </>
            ) : (
              /* Beautiful placeholder when no image */
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="w-16 h-16 rounded-2xl bg-rose-gold/10 border border-rose-gold/20 flex items-center justify-center"
                >
                  <ImagePlus className="w-7 h-7 text-rose-gold/60" />
                </motion.div>
                <div className="text-center">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-rose-gold/60">
                    Photo slot #{item.id}
                  </p>
                  <p className="text-[8px] text-gray-400 mt-1 leading-tight">
                    Add your sister photo as photo{item.id}.jpg
                  </p>
                </div>
                {/* Decorative floating sparkles */}
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      top: `${20 + i * 20}%`,
                      left: `${15 + i * 20}%`,
                    }}
                    animate={{
                      y: [-5, 5, -5],
                      opacity: [0.3, 0.7, 0.3],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2 + i * 0.4,
                      delay: i * 0.3,
                    }}
                  >
                    <Sparkles className="w-3 h-3 text-liquid-gold/40" />
                  </motion.div>
                ))}
              </div>
            )}

            {/* Heart corner ornament */}
            <div className="absolute top-2 right-2 p-1.5 rounded-full bg-white/60 dark:bg-black/40 backdrop-blur-sm shadow">
              <Heart className="w-3 h-3 text-rose-gold fill-rose-gold/30" />
            </div>
          </div>

          {/* Polaroid handwritten label */}
          <div className="absolute bottom-3 left-0 right-0 text-center px-4">
            <h4 className="font-cursive text-xl text-rose-gold dark:text-[#ffcaad] leading-none">
              {item.title}
            </h4>
            <span className="text-[8px] uppercase tracking-widest text-liquid-gold/70 font-bold block mt-1">
              Tap to flip ✦ Memory #{item.id}
            </span>
          </div>
        </div>

        {/* ── BACK: Heartfelt message ── */}
        <div
          className="absolute inset-4 flex flex-col items-center justify-center text-center p-2 rounded-lg bg-gradient-to-br from-pastel-pink/30 to-transparent dark:from-rose-gold/10"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-12 h-50 rounded-full bg-rose-gold/10 border border-rose-gold/20 flex items-center justify-center mb-4"
          >
            <Heart className="w-6 h-12 text-rose-gold fill-rose-gold/20" />
          </motion.div>

          <h5 className="font-serif text-base font-bold text-gray-800 dark:text-rich-cream mb-3">
            {item.title}
          </h5>

          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans italic max-w-[200px]">
            &quot;{item.caption}&quot;
          </p>

          <div className="flex items-center gap-1.5 mt-6 text-[8px] uppercase tracking-widest text-rose-gold/70 font-bold border-t border-rose-gold/10 pt-4 w-full justify-center">
            <Sparkles className="w-3 h-3 text-liquid-gold" />
            Happy Birthday Akshara
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function MemoryGallery() {
  return (
    <section id="memory-gallery" className="py-24 px-3 max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-rose-gold dark:text-rose-gold/80 block mb-2">
          Memory Vault
        </span>
        <h2 className="text-4xl font-serif dark:text-rich-cream mb-2">
          Our Polaroid Gallery
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto">
          Four special photo slots for your favorite memories with Akshara. Flip each polaroid to read a birthday caption.
        </p>
      </div>

      {/* Responsive Masonry-style Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 items-start">
        {MEMORIES.map((item, index) => (
          <PolaroidCard key={item.id} item={item} index={index} />
        ))}
      </div>

    </section>
  );
}
