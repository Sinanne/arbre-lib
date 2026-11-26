import { motion } from 'motion/react';

interface LeafSpec {
  id: number;
  startX: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  rotateEnd: number;
  color: string;
}

const LEAVES: LeafSpec[] = [
  { id: 1, startX: '14%', size: 15, duration: 13, delay: 0, driftX: 48, rotateEnd: 210, color: '#C69C4E' },
  { id: 2, startX: '36%', size: 12, duration: 16, delay: 2.5, driftX: -36, rotateEnd: -170, color: '#4B8E6C' },
  { id: 3, startX: '62%', size: 16, duration: 14.5, delay: 1.2, driftX: 54, rotateEnd: 185, color: '#D7B674' },
  { id: 4, startX: '78%', size: 13, duration: 17, delay: 4, driftX: -42, rotateEnd: -200, color: '#397758' },
  { id: 5, startX: '88%', size: 14, duration: 15, delay: 6, driftX: -28, rotateEnd: 155, color: '#C69C4E' },
  { id: 6, startX: '48%', size: 11, duration: 18, delay: 7.5, driftX: 34, rotateEnd: -160, color: '#589D7A' },
];

export function FallingLeavesLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {LEAVES.map((leaf) => (
        <motion.div
          key={leaf.id}
          initial={{ y: -32, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '78vh'],
            x: [0, leaf.driftX, leaf.driftX * 0.4, leaf.driftX * 1.15],
            opacity: [0, 0.55, 0.48, 0],
            rotate: [0, leaf.rotateEnd * 0.5, leaf.rotateEnd],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: leaf.startX, width: leaf.size, height: leaf.size }}
          className="absolute top-0 will-change-transform"
        >
          <svg viewBox="0 0 24 24" className="w-full h-full" fill={leaf.color}>
            <path d="M12 2C7 6 4 11 6 17c1.5 2.5 4 4 6 5 2-1 4.5-2.5 6-5 2-6-1-11-6-15zm0 4.2v12.3" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
