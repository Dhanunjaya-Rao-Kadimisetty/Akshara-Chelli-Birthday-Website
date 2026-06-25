"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Calendar, Heart, Clock } from "lucide-react";

// Configurable Birthdate: June 7, 2004.
// Use local midnight so the age changes as soon as the calendar date changes.
const BIRTH_DATE = new Date(2004, 5, 7);

function getBirthdayForYear(year: number) {
  return new Date(year, BIRTH_DATE.getMonth(), BIRTH_DATE.getDate());
}

function calculateBirthdayTicker(now = new Date()) {
  const msPerSecond = 1000;
  const msPerMinute = 60000;
  const msPerHour = 3600000;
  const msPerDay = 86400000;

  let years = now.getFullYear() - BIRTH_DATE.getFullYear();
  let lastBirthday = getBirthdayForYear(now.getFullYear());

  if (now < lastBirthday) {
    years -= 1;
    lastBirthday = getBirthdayForYear(now.getFullYear() - 1);
  }

  const diffSinceLastBirthday = Math.max(0, now.getTime() - lastBirthday.getTime());

  const days = Math.floor(diffSinceLastBirthday / msPerDay);
  const remainingAfterDays = diffSinceLastBirthday % msPerDay;

  const hours = Math.floor(remainingAfterDays / msPerHour);
  const remainingAfterHours = remainingAfterDays % msPerHour;

  const minutes = Math.floor(remainingAfterHours / msPerMinute);
  const remainingAfterMinutes = remainingAfterHours % msPerMinute;

  const seconds = Math.floor(remainingAfterMinutes / msPerSecond);
  const milliseconds = remainingAfterMinutes % msPerSecond;

  return {
    years,
    days,
    hours,
    minutes,
    seconds,
    milliseconds,
  };
}

export default function NeumorphicCalendar() {
  const [ticker, setTicker] = useState({
    years: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    milliseconds: 0,
  });

  const requestRef = useRef<number | null>(null);

  useEffect(() => {
    const calculateTimeElapsed = () => {
      setTicker(calculateBirthdayTicker());
      requestRef.current = requestAnimationFrame(calculateTimeElapsed);
    };

    requestRef.current = requestAnimationFrame(calculateTimeElapsed);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  // Dynamically calculate Month Name and Calendar cells based on BIRTH_DATE
  const year = BIRTH_DATE.getFullYear();
  const monthIndex = BIRTH_DATE.getMonth(); // 0-indexed
  
  // Format Month name (e.g. "June 2004")
  const monthName = BIRTH_DATE.toLocaleString("default", { month: "long" }) + " " + year;

  // Find first day of birth month (0 = Sunday, 1 = Monday, etc.)
  const firstDayOffset = new Date(year, monthIndex, 1).getDay();

  // Find total days in birth month (e.g. 30 days for June)
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const calendarCells = [];

  // Pad empty days before month start
  for (let i = 0; i < firstDayOffset; i++) {
    calendarCells.push(null);
  }
  // Fill monthly cells
  for (let i = 1; i <= daysInMonth; i++) {
    calendarCells.push(i);
  }

  const formatNumber = (num: number, digits = 2) => {
    return num.toString().padStart(digits, "0");
  };

  return (
    <section id="time-capsule" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-rose-gold dark:text-rose-gold/80 block mb-2">
          Time Capsule &amp; Milestones
        </span>
        <h2 className="text-4xl font-serif dark:text-rich-cream">
          Her Journey on Earth
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto">
          Tracking the exact moments since she arrived to make the world a warmer, brighter place for everyone around her.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8 items-stretch">
        
        {/* Neumorphic Calendar (2/5 width) */}
        <div className="lg:col-span-2 flex flex-col justify-between p-6 md:p-8 rounded-3xl bg-rich-cream dark:bg-[#1a1315] shadow-xl border border-rose-gold/5 relative overflow-hidden">
          
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-rose-gold/10">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-rose-gold" />
              <span className="font-serif text-lg font-bold dark:text-rich-cream">{monthName}</span>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#d4af37]">Birth Month</span>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-sans mb-4">
            {/* Days header */}
            {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
              <span key={i} className="font-semibold text-rose-gold/60 dark:text-rich-cream/40 uppercase text-[10px]">
                {day}
              </span>
            ))}

            {/* Days cells */}
            {calendarCells.map((day, idx) => {
              const isBirthdate = day === BIRTH_DATE.getDate();
              return (
                <div 
                  key={idx} 
                  className="relative h-9 flex items-center justify-center rounded-lg text-xs"
                >
                  {day !== null ? (
                    <>
                      {isBirthdate ? (
                        // Pulsing Golden Glow Heart
                        <div className="absolute inset-0 flex items-center justify-center">
                          <motion.div
                            animate={{ scale: [0.95, 1.15, 0.95] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                            className="text-[#d4af37] relative flex items-center justify-center"
                          >
                            <Heart className="w-8 h-8 fill-[#d4af37]/20 stroke-[#d4af37] stroke-[1.5]" />
                            <span className="absolute text-[10px] font-bold text-gray-900 dark:text-rich-cream top-[7px]">
                              {day}
                            </span>
                          </motion.div>
                        </div>
                      ) : (
                        <span className="text-gray-700 dark:text-rich-cream/80">{day}</span>
                      )}
                    </>
                  ) : (
                    <span className="opacity-0"></span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-[10px] uppercase tracking-wider text-rose-gold/60 font-semibold text-center italic mt-2">
            ✨ June 7, 2004 — A star was born
          </div>

        </div>

        {/* Real-time Ticker (3/5 width) */}
        <div className="lg:col-span-3 flex flex-col justify-between p-6 md:p-8 rounded-3xl bg-white/40 dark:bg-zinc-950/20 glass-panel relative overflow-hidden">
          
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-rose-gold/10">
            <Clock className="w-5 h-5 text-rose-gold" />
            <span className="font-serif text-lg font-bold dark:text-rich-cream">Dynamic Time Capsule</span>
          </div>

          {/* Time capsules grids */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
            
            {/* Years */}
            <div className="p-4 rounded-2xl bg-rich-cream/50 dark:bg-zinc-900/40 border border-rose-gold/10 text-center shadow-sm">
              <div className="text-2xl md:text-3xl font-bold font-serif text-rose-gold dark:text-[#ffdf7a]">
                {formatNumber(ticker.years)}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mt-1">Years</div>
            </div>

            {/* Days */}
            <div className="p-4 rounded-2xl bg-rich-cream/50 dark:bg-zinc-900/40 border border-rose-gold/10 text-center shadow-sm">
              <div className="text-2xl md:text-3xl font-bold font-serif text-rose-gold dark:text-[#ffdf7a]">
                {formatNumber(ticker.days, 3)}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mt-1">Days</div>
            </div>

            {/* Hours */}
            <div className="p-4 rounded-2xl bg-rich-cream/50 dark:bg-zinc-900/40 border border-rose-gold/10 text-center shadow-sm">
              <div className="text-2xl md:text-3xl font-bold font-serif text-rose-gold dark:text-[#ffdf7a]">
                {formatNumber(ticker.hours)}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mt-1">Hours</div>
            </div>

            {/* Minutes */}
            <div className="p-4 rounded-2xl bg-rich-cream/50 dark:bg-zinc-900/40 border border-rose-gold/10 text-center shadow-sm">
              <div className="text-2xl md:text-3xl font-bold font-serif text-rose-gold dark:text-[#ffdf7a]">
                {formatNumber(ticker.minutes)}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mt-1">Minutes</div>
            </div>

            {/* Seconds */}
            <div className="p-4 rounded-2xl bg-rich-cream/50 dark:bg-zinc-900/40 border border-rose-gold/10 text-center shadow-sm">
              <div className="text-2xl md:text-3xl font-bold font-serif text-rose-gold dark:text-[#ffdf7a]">
                {formatNumber(ticker.seconds)}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mt-1">Seconds</div>
            </div>

            {/* Milliseconds (Smooth live high refresh ticker) */}
            <div className="p-4 rounded-2xl bg-rose-gold/5 dark:bg-rose-gold/10 border border-[#d4af37]/30 text-center shadow-sm relative overflow-hidden">
              <div className="text-2xl md:text-3xl font-bold font-serif text-[#d4af37] dark:text-[#ffdf7a]">
                {formatNumber(ticker.milliseconds, 3)}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[#d4af37] font-bold mt-1 animate-pulse">
                Milliseconds
              </div>
            </div>

          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed text-center max-w-md mx-auto italic">
            "Over two decades of laughter, dreams, warmth, and beautiful memories. You are more than own family—you are chosen family, and my life is infinitely richer because you exist."
          </p>

        </div>

      </div>
    </section>
  );
}
