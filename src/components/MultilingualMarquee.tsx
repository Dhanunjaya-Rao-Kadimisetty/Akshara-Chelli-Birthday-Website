"use client";

import React from "react";
import { Sparkles } from "lucide-react";

interface WishItem {
  language: string;
  text: string;
  script: string;
}

const WISHES: WishItem[] = [
  { language: "Assamese", script: "জন্মদিনৰ শুভেচ্ছা, অক্ষৰা!", text: "Happy Birthday, Akshara!" },
  { language: "Bengali", script: "শুভ জন্মদিন, অক্ষরা!", text: "Happy Birthday, Akshara!" },
  { language: "Bodo", script: "जन्मदिननि गोजोन खौरां, अक्षरा!", text: "Happy Birthday, Akshara!" },
  { language: "Dogri", script: "जन्मदिन दियां शुभकामनां, अक्षरा!", text: "Happy Birthday, Akshara!" },
  { language: "Gujarati", script: "જન્મદિવસની શુભકામનાઓ, અક્ષરા!", text: "Happy Birthday, Akshara!" },
  { language: "Hindi", script: "जन्मदिन की शुभकामनाएँ, अक्षरा!", text: "Happy Birthday, Akshara!" },
  { language: "Kannada", script: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು, ಅಕ್ಷರಾ!", text: "Happy Birthday, Akshara!" },
  { language: "Kashmiri", script: "سالگرہ مبارک، اَکشرا!", text: "Happy Birthday, Akshara!" },
  { language: "Konkani", script: "जन्मदिसाच्यो परबीं, अक्षरा!", text: "Happy Birthday, Akshara!" },
  { language: "Maithili", script: "जन्मदिनक शुभकामना, अक्षरा!", text: "Happy Birthday, Akshara!" },
  { language: "Malayalam", script: "ജന്മദിനാശംസകൾ, അക്ഷരാ!", text: "Happy Birthday, Akshara!" },
  { language: "Manipuri (Meitei)", script: "ꯄꯣꯛꯄꯥ ꯅꯨꯃꯤꯠꯀꯤ ꯌꯥꯏꯐꯔꯦ, ꯑꯛꯁꯔꯥ!", text: "Happy Birthday, Akshara!" },
  { language: "Marathi", script: "वाढदिवसाच्या हार्दिक शुभेच्छा, अक्षरा!", text: "Happy Birthday, Akshara!" },
  { language: "Nepali", script: "जन्मदिनको शुभकामना, अक्षरा!", text: "Happy Birthday, Akshara!" },
  { language: "Odia", script: "ଜନ୍ମଦିନର ଶୁଭେଚ୍ଛା, ଅକ୍ଷରା!", text: "Happy Birthday, Akshara!" },
  { language: "Punjabi", script: "ਜਨਮਦਿਨ ਦੀਆਂ ਮੁਬਾਰਕਾਂ, ਅਕਸ਼ਰਾ!", text: "Happy Birthday, Akshara!" },
  { language: "Sanskrit", script: "जन्मदिनस्य शुभाशयाः, अक्षरा!", text: "Happy Birthday, Akshara!" },
  { language: "Santali", script: "ᱡᱟᱱᱟᱢ ᱢᱟᱦᱟᱸ ᱨᱮᱭᱟᱜ ᱥᱩᱵᱷᱮᱪᱷᱟ, ᱚᱠᱥᱷᱟᱨᱟ!", text: "Happy Birthday, Akshara!" },
  { language: "Sindhi", script: "جنم ڏينهن جون واڌايون، اکشرا!", text: "Happy Birthday, Akshara!" },
  { language: "Tamil", script: "பிறந்தநாள் வாழ்த்துகள், அக்ஷரா!", text: "Happy Birthday, Akshara!" },
  { language: "Telugu", script: "పుట్టినరోజు శుభాకాంక్షలు, అక్షరా!", text: "Happy Birthday, Akshara!" },
  { language: "Urdu", script: "سالگرہ مبارک، اکشرا!", text: "Happy Birthday, Akshara!" },
];

export default function MultilingualMarquee() {
  const doubledWishes = [...WISHES, ...WISHES];

  return (
    <div className="w-full bg-gradient-to-r from-rose-gold/5 via-rose-gold/10 to-rose-gold/5 py-8 border-y border-rose-gold/10 overflow-hidden relative select-none">
      <div className="absolute top-0 bottom-0 left-0 w-16 md:w-32 bg-gradient-to-r from-rich-cream dark:from-[#0d090a] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-16 md:w-32 bg-gradient-to-l from-rich-cream dark:from-[#0d090a] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-infinite-scroll whitespace-nowrap">
        {doubledWishes.map((wish, index) => (
          <div
            key={`${wish.language}-${index}`}
            className="flex items-center gap-6 md:gap-8 px-6 md:px-10 text-rose-gold dark:text-rich-cream"
          >
            <div className="flex flex-col items-start">
              <span className="font-serif text-xl md:text-2xl font-bold tracking-wide">
                {wish.script}
              </span>
              <span className="text-[9px] uppercase tracking-widest text-[#d4af37] font-semibold mt-1">
                {wish.language} • {wish.text}
              </span>
            </div>

            <div className="flex items-center justify-center text-liquid-gold/60 mx-2 animate-pulse">
              <Sparkles className="w-5 h-5 fill-liquid-gold/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
