"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useDragControls } from "framer-motion";
import { Hand, Sparkles } from "lucide-react";

interface StickyNote {
  id: number;
  name: string;
  wish: string;
  color: string;
  x: number;
  y: number;
  rotate: number;
}

const COLOR_OPTIONS = [
  { class: "bg-[#ffe5ec] dark:bg-[#4a2e34] border-[#ffcad4]" },
  { class: "bg-[#e2eafc] dark:bg-[#202c45] border-[#d7e3fc]" },
  { class: "bg-[#fdf0d5] dark:bg-[#4a3e20] border-[#fcd5a1]" },
  { class: "bg-[#e8f5e9] dark:bg-[#1c351f] border-[#c8e6c9]" },
  { class: "bg-[#f3e5f5] dark:bg-[#341d38] border-[#e1bee7]" },
];

const STICKY_NOTES_STORAGE_KEY = "akshara-sticky-notes";

const DEFAULT_STICKY_NOTES: StickyNote[] = [
  {
    id: 1001,
    name: "Dhanunjaya",
    wish: `Dear Sister,

If I had one wish today, it would be for you to always stay happy.

You have spent so much of your life caring for others.

Today, I hope life gives back all the love, kindness, and happiness that you truly deserve.

Happy Birthday to my sister from another mother. <3`,
    color: COLOR_OPTIONS[0].class,
    x: 5,
    y: 8,
    rotate: -4,
  },
  {
    id: 1002,
    name: "Dhanunjaya",
    wish: `Happy Birthday, Akshara.

Blood may not define our bond, but love certainly does.

You came into my life as a sister and became another mother to my heart.

No matter where life takes us, you will always be one of the greatest blessings I have ever received. <3`,
    color: COLOR_OPTIONS[1].class,
    x: 36,
    y: 6,
    rotate: 3,
  },
  {
    id: 1003,
    name: "Dhanunjaya",
    wish: `Another year older, another year more beautiful, wiser, and stronger.

Thank you for being not just my sister but also my guide, protector, and forever friend.

Wishing you a year full of joy and success.`,
    color: COLOR_OPTIONS[2].class,
    x: 68,
    y: 9,
    rotate: -2,
  },
  {
    id: 1004,
    name: "Dhanunjaya",
    wish: `On your special day, I just want you to know how grateful I am to have you in my life.

You have been my strength in difficult times and my biggest cheerleader in happy moments.

Happy Birthday, Akshara. You deserve all the love in the world.`,
    color: COLOR_OPTIONS[3].class,
    x: 7,
    y: 48,
    rotate: 2,
  },
  {
    id: 1005,
    name: "Dhanunjaya",
    wish: `In another life, in another family, in another world,

I would still choose you as my sister.

Because some souls are connected far beyond blood and time.`,
    color: COLOR_OPTIONS[4].class,
    x: 39,
    y: 50,
    rotate: -3,
  },
  {
    id: 1006,
    name: "Dhanunjaya",
    wish: `If someone asks me what a blessing looks like,

I would simply point to you.

Thank you for being my sister, my friend, and another mother in my life.`,
    color: COLOR_OPTIONS[0].class,
    x: 69,
    y: 49,
    rotate: 4,
  },
];

function isStickyNote(note: unknown): note is StickyNote {
  if (typeof note !== "object" || note === null) return false;

  const candidate = note as Partial<StickyNote>;

  return (
    typeof candidate.id === "number" &&
    typeof candidate.name === "string" &&
    typeof candidate.wish === "string" &&
    typeof candidate.color === "string" &&
    typeof candidate.x === "number" &&
    typeof candidate.y === "number" &&
    typeof candidate.rotate === "number"
  );
}

function mergeDefaultNotes(savedNotes: StickyNote[]) {
  const savedDefaultNotesById = new Map(
    savedNotes
      .filter((note) => DEFAULT_STICKY_NOTES.some((defaultNote) => defaultNote.id === note.id))
      .map((note) => [note.id, note])
  );

  return DEFAULT_STICKY_NOTES.map((note) => savedDefaultNotesById.get(note.id) ?? note);
}

function StickyNoteCard({
  note,
  boardRef,
  isDesktopLayout,
}: {
  note: StickyNote;
  boardRef: React.RefObject<HTMLDivElement | null>;
  isDesktopLayout: boolean;
}) {
  const dragControls = useDragControls();

  function startPinDrag(event: React.PointerEvent<HTMLButtonElement>) {
    dragControls.start(event);
  }

  return (
    <motion.div
      drag
      dragControls={dragControls}
      dragListener={isDesktopLayout}
      dragConstraints={boardRef}
      dragElastic={0.1}
      dragMomentum
      initial={{
        x: isDesktopLayout ? `${note.x}%` : 0,
        y: isDesktopLayout ? `${note.y}%` : 0,
        scale: 0.8,
        opacity: 0,
        rotate: isDesktopLayout ? note.rotate : 0,
      }}
      animate={{
        scale: 1,
        opacity: 1,
        rotate: isDesktopLayout ? note.rotate : 0,
      }}
      whileDrag={{
        scale: 1.05,
        rotate: 0,
        zIndex: 40,
        boxShadow: "0 15px 35px -5px rgba(0,0,0,0.15)",
      }}
      transition={{ duration: 0.4 }}
      className={`relative md:absolute z-10 mb-5 last:mb-0 mx-auto w-full max-w-[320px] md:mx-0 md:mb-0 md:w-[220px] p-4 rounded-xl border shadow-md cursor-default md:cursor-grab md:active:cursor-grabbing select-text md:select-none flex flex-col justify-between min-h-[180px] max-h-none md:max-h-[310px] overflow-visible md:overflow-y-auto font-sans touch-pan-y ${note.color}`}
      style={{ top: 0, left: 0 }}
    >
      <button
        type="button"
        aria-label={`Drag ${note.name}'s sticky note`}
        onPointerDown={startPinDrag}
        className="absolute top-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full cursor-grab active:cursor-grabbing touch-none"
      >
        <span className="block mx-auto mt-[5px] w-2.5 h-2.5 rounded-full bg-rose-gold/60 border border-white/40 shadow-sm" />
      </button>

      <p className="text-xs text-gray-700 dark:text-rich-cream/90 leading-relaxed font-medium mb-3 mt-1.5 pr-1 whitespace-pre-wrap break-words">
        &quot;{note.wish}&quot;
      </p>

      <div className="flex items-center justify-between border-t border-rose-gold/10 pt-2 mt-auto text-[9px] uppercase tracking-wider font-bold">
        <span className="text-rose-gold dark:text-[#ffcaad] truncate max-w-[100px]">
          - {note.name}
        </span>
        <span className="text-[#d4af37] flex items-center justify-center">
          <Sparkles className="w-3 h-3" />
        </span>
      </div>
    </motion.div>
  );
}

export default function Guestbook() {
  const [notes, setNotes] = useState<StickyNote[]>(DEFAULT_STICKY_NOTES);
  const [hasLoadedNotes, setHasLoadedNotes] = useState(false);
  const [canDragNotes, setCanDragNotes] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const updateCanDrag = () => setCanDragNotes(mediaQuery.matches);

    updateCanDrag();
    mediaQuery.addEventListener("change", updateCanDrag);

    return () => mediaQuery.removeEventListener("change", updateCanDrag);
  }, []);

  useEffect(() => {
    try {
      const savedNotes = window.localStorage.getItem(STICKY_NOTES_STORAGE_KEY);

      if (savedNotes) {
        const parsedNotes: unknown = JSON.parse(savedNotes);

        if (Array.isArray(parsedNotes)) {
          setNotes(mergeDefaultNotes(parsedNotes.filter(isStickyNote)));
        }
      }
    } catch (error) {
      console.warn("Could not load saved sticky notes.", error);
    } finally {
      setHasLoadedNotes(true);
    }
  }, []);

  useEffect(() => {
    if (!hasLoadedNotes) return;

    try {
      window.localStorage.setItem(STICKY_NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch (error) {
      console.warn("Could not save sticky notes.", error);
    }
  }, [hasLoadedNotes, notes]);

  return (
    <section id="guestbook" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-rose-gold dark:text-rose-gold/80 block mb-2">
          Friendship corkboard
        </span>
        <h2 className="text-4xl font-serif dark:text-rich-cream">
          Micro-Guestbook wishes canvas
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto">
          A little board of birthday wishes for Akshara. Grab any note and drag it around!
        </p>
      </div>

      <div className="grid gap-8 items-stretch">
        <div
          ref={boardRef}
          className="min-h-0 md:min-h-[780px] rounded-3xl bg-white/20 dark:bg-zinc-950/20 glass-panel border border-rose-gold/10 relative overflow-visible md:overflow-hidden p-4 md:p-6 select-auto md:select-none shadow-inner"
        >
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#332729_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-50" />

          <div className="absolute top-4 right-4 flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-widest text-[#d4af37] bg-white/40 dark:bg-black/40 px-2 py-1 rounded-full border border-[#d4af37]/10 pointer-events-none">
            <Hand className="w-3 h-3" />
            Drag Sticky Notes Around
          </div>

          {notes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center px-8 pointer-events-none">
              <div className="max-w-sm text-center rounded-3xl border border-rose-gold/10 bg-rich-cream/70 dark:bg-zinc-950/50 px-6 py-7 shadow-sm backdrop-blur-sm">
                <Sparkles className="w-7 h-7 mx-auto mb-3 text-liquid-gold" />
                <p className="font-serif text-xl text-rose-gold dark:text-[#ffcaad]">
                  Akshara's birthday board is ready
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                  Birthday wishes will appear here.
                </p>
              </div>
            </div>
          )}

          {notes.map((note) => (
            <StickyNoteCard
              key={note.id}
              note={note}
              boardRef={boardRef}
              isDesktopLayout={canDragNotes}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
