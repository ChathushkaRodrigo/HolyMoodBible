"use client";
import { motion } from "framer-motion";

type Mood = "joyful" | "anxious" | "sad" | "angry" | "weary";

const shapes: Record<
  Mood,
  { mouth: string; brow: [string, string]; eyeY: number; eyeR: number }
> = {
  joyful: {
    mouth: "M50 110 Q80 140 110 110",
    brow: ["M40 50 Q50 42 60 50", "M100 50 Q110 42 120 50"],
    eyeY: 75,
    eyeR: 6,
  },
  anxious: {
    mouth: "M60 120 Q80 115 100 120",
    brow: ["M40 55 Q50 38 60 45", "M100 45 Q110 38 120 55"],
    eyeY: 78,
    eyeR: 5,
  },
  sad: {
    mouth: "M55 130 Q80 110 105 130",
    brow: ["M40 50 Q50 60 60 52", "M100 52 Q110 60 120 50"],
    eyeY: 80,
    eyeR: 6,
  },
  angry: {
    mouth: "M60 120 L100 120",
    brow: ["M40 60 L60 45", "M100 45 L120 60"],
    eyeY: 75,
    eyeR: 6,
  },
  weary: {
    mouth: "M70 122 L90 122",
    brow: ["M40 50 L60 50", "M100 50 L120 50"],
    eyeY: 78,
    eyeR: 3,
  },
};

export default function MoodFace({
  mood = "joyful",
  size = 220,
}: {
  mood?: Mood;
  size?: number;
}) {
  const s = shapes[mood];
  return (
    <div
      className="relative flex items-center justify-center rounded-full bg-white/70 backdrop-blur shadow-[0_10px_40px_rgba(67,101,88,0.10)]"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 160 160" width={size * 0.65} height={size * 0.65} fill="none">
        <motion.path
          animate={{ d: s.brow[0] }}
          transition={{ duration: 0.6 }}
          stroke="#436558"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <motion.path
          animate={{ d: s.brow[1] }}
          transition={{ duration: 0.6 }}
          stroke="#436558"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <motion.circle
          animate={{ cy: s.eyeY, r: s.eyeR }}
          transition={{ duration: 0.5 }}
          cx={50}
          fill="#436558"
        />
        <motion.circle
          animate={{ cy: s.eyeY, r: s.eyeR }}
          transition={{ duration: 0.5 }}
          cx={110}
          fill="#436558"
        />
        <motion.path
          animate={{ d: s.mouth }}
          transition={{ duration: 0.6 }}
          stroke="#436558"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
