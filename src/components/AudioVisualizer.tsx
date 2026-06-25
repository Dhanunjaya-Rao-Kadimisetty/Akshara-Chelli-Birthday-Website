"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

interface AudioVisualizerProps {
  isPlayingActive: boolean;
}

type WindowWithLegacyAudioContext = Window & {
  webkitAudioContext?: typeof AudioContext;
};

const CHORD_PROGRESSIONS = [
  [261.63, 329.63, 392.0],
  [220.0, 329.63, 440.0],
  [246.94, 293.66, 392.0],
  [196.0, 293.66, 392.0],
];

const BASS_NOTES = [130.81, 110.0, 123.47, 98.0];

const MELODY = [
  659.25, 659.25, 698.46, 783.99,
  783.99, 698.46, 659.25, 587.33,
  523.25, 587.33, 659.25, 523.25,
  587.33, 659.25, 783.99, 880.0,
];

const MASTER_VOLUME = 0.48;
const BUS_VOLUME = 0.92;
const BASS_VOLUME = 0.115;
const CHORD_VOLUME = 0.044;
const MELODY_VOLUME = 0.135;
const SPARKLE_VOLUME = 0.04;

export default function AudioVisualizer({ isPlayingActive }: AudioVisualizerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const loopTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const activeOscillatorsRef = useRef<OscillatorNode[]>([]);

  const trackOscillator = (oscillator: OscillatorNode) => {
    activeOscillatorsRef.current.push(oscillator);
    oscillator.onended = () => {
      activeOscillatorsRef.current = activeOscillatorsRef.current.filter((node) => node !== oscillator);
    };
  };

  const playTone = useCallback(
    (
      audioContext: AudioContext,
      output: AudioNode,
      frequency: number,
      startTime: number,
      duration: number,
      volume: number,
      type: OscillatorType = "sine"
    ) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, startTime);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      oscillator.connect(gain);
      gain.connect(output);
      oscillator.start(startTime);
      oscillator.stop(startTime + duration + 0.03);
      trackOscillator(oscillator);
    },
    []
  );

  const stopAmbientMusic = useCallback(() => {
    if (loopTimerRef.current) {
      clearInterval(loopTimerRef.current);
      loopTimerRef.current = null;
    }

    const audioContext = audioContextRef.current;
    const masterGain = masterGainRef.current;
    const oscillatorsToStop = activeOscillatorsRef.current;
    activeOscillatorsRef.current = [];

    if (audioContext && masterGain) {
      const currentTime = audioContext.currentTime;
      const fadeEndTime = currentTime + 0.22;

      masterGain.gain.cancelScheduledValues(currentTime);
      masterGain.gain.setValueAtTime(masterGain.gain.value, currentTime);
      masterGain.gain.linearRampToValueAtTime(0.0001, fadeEndTime);

      window.setTimeout(() => {
        oscillatorsToStop.forEach((oscillator) => {
          try {
            oscillator.stop();
          } catch {
            // Already stopped by its envelope.
          }
        });
        void audioContext.close();
      }, 260);
    }

    audioContextRef.current = null;
    masterGainRef.current = null;
    setIsPlaying(false);
  }, []);

  const startAmbientMusic = useCallback(async () => {
    if (audioContextRef.current && masterGainRef.current) {
      if (audioContextRef.current.state === "suspended") {
        await audioContextRef.current.resume();
      }
      const currentTime = audioContextRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(currentTime);
      masterGainRef.current.gain.linearRampToValueAtTime(MASTER_VOLUME, currentTime + 0.45);
      setIsPlaying(true);
      return;
    }

    const AudioContextClass =
      window.AudioContext || (window as WindowWithLegacyAudioContext).webkitAudioContext;

    if (!AudioContextClass) {
      setIsPlaying(false);
      return;
    }

    const audioContext = new AudioContextClass();
    const masterGain = audioContext.createGain();
    const shimmerDelay = audioContext.createDelay();
    const delayGain = audioContext.createGain();
    const musicBus = audioContext.createGain();

    masterGain.gain.value = 0.0001;
    musicBus.gain.value = BUS_VOLUME;
    shimmerDelay.delayTime.value = 0.26;
    delayGain.gain.value = 0.24;

    musicBus.connect(masterGain);
    musicBus.connect(shimmerDelay);
    shimmerDelay.connect(delayGain);
    delayGain.connect(masterGain);
    masterGain.connect(audioContext.destination);

    let step = 0;

    const playLoop = () => {
      const now = audioContext.currentTime + 0.04;
      const beat = 0.42;
      const chordIndex = Math.floor(step / 4) % CHORD_PROGRESSIONS.length;
      const chord = CHORD_PROGRESSIONS[chordIndex];
      const bass = BASS_NOTES[chordIndex];

      if (step % 4 === 0) {
        playTone(audioContext, musicBus, bass, now, beat * 2.9, BASS_VOLUME, "sine");
        chord.forEach((frequency, index) => {
          playTone(audioContext, musicBus, frequency * 2, now + index * 0.035, beat * 3.4, CHORD_VOLUME, "sine");
        });
      }

      const melodyFrequency = MELODY[step % MELODY.length];
      playTone(audioContext, musicBus, melodyFrequency, now, beat * 0.9, MELODY_VOLUME, "triangle");

      if (step % 2 === 1) {
        playTone(audioContext, musicBus, chord[(step + 1) % chord.length] * 4, now + beat * 0.55, beat * 0.7, SPARKLE_VOLUME, "sine");
      }

      if (step % 4 === 2) {
        playTone(audioContext, musicBus, melodyFrequency * 1.5, now + beat * 0.35, beat * 0.65, SPARKLE_VOLUME * 0.8, "triangle");
      }

      step += 1;
    };

    audioContextRef.current = audioContext;
    masterGainRef.current = masterGain;

    if (audioContext.state === "suspended") {
      await audioContext.resume();
    }

    masterGain.gain.linearRampToValueAtTime(MASTER_VOLUME, audioContext.currentTime + 0.55);
    playLoop();
    loopTimerRef.current = setInterval(playLoop, 420);
    setIsPlaying(true);
  }, [playTone]);

  useEffect(() => {
    if (isPlayingActive) {
      startAmbientMusic().catch((error) => {
        console.warn("Music playback needs a user click before it can start.", error);
        setIsPlaying(false);
      });
    } else {
      stopAmbientMusic();
    }

    return stopAmbientMusic;
  }, [isPlayingActive, startAmbientMusic, stopAmbientMusic]);

  const togglePlayback = () => {
    if (isPlaying) {
      stopAmbientMusic();
    } else {
      startAmbientMusic().catch((error) => {
        console.error("Playback failed: ", error);
        setIsPlaying(false);
      });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <motion.button
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause birthday music" : "Play birthday music"}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="glass-panel p-3.5 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:border-rose-gold/40 text-rose-gold dark:text-rich-cream focus:outline-none"
      >
        <div className="flex items-center gap-2">
          <div className="flex items-end gap-[3px] h-4 w-5">
            {[1, 2, 3, 4].map((bar) => (
              <motion.div
                key={bar}
                animate={
                  isPlaying
                    ? {
                        height: ["20%", "100%", "40%", "80%", "20%"],
                      }
                    : { height: "20%" }
                }
                transition={{
                  duration: 0.8 + bar * 0.15,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-[3px] bg-rose-gold dark:bg-liquid-gold rounded-full"
              />
            ))}
          </div>

          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-rose-gold dark:text-rich-cream" />
          ) : (
            <VolumeX className="w-4 h-4 text-rose-gold/60 dark:text-rich-cream/60" />
          )}
        </div>
      </motion.button>
    </div>
  );
}
