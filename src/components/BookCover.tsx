import { useState, type PointerEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import type { Book, Locale } from '../types/library';

interface BookCoverProps {
  book: Book;
  locale: Locale;
  className?: string;
}

function MotifGlyph({
  motif,
  color,
}: {
  motif: Book['coverStyle']['motif'];
  color: string;
}) {
  switch (motif) {
    case 'botanical':
      return (
        <svg viewBox="0 0 64 64" className="w-10 h-10 opacity-85" fill="none" stroke={color} strokeWidth="1.4">
          <path d="M32 54V16" strokeLinecap="round" />
          <path d="M32 42C24 40 19 34 19 26c6 0 11 4 13 10" />
          <path d="M32 34c8-2 13-8 13-16-6 0-11 4-13 10" />
          <path d="M32 22c-4-5-4-11 0-14 4 3 4 9 0 14z" />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 64 64" className="w-10 h-10 opacity-85" fill="none" stroke={color} strokeWidth="1.4">
          <path d="M16 54V28c0-10 7-18 16-18s16 8 16 18v26" />
          <path d="M22 54V30c0-6.5 4.5-12 10-12s10 5.5 10 12v24" />
          <line x1="12" y1="54" x2="52" y2="54" />
        </svg>
      );
    case 'calligraphy':
      return (
        <svg viewBox="0 0 64 64" className="w-10 h-10 opacity-85" fill="none" stroke={color} strokeWidth="1.4">
          <path d="M14 44c12-18 24-28 36-30-6 12-14 22-28 30" strokeLinecap="round" />
          <circle cx="44" cy="40" r="2.2" fill={color} />
          <circle cx="22" cy="22" r="1.8" fill={color} />
        </svg>
      );
    case 'medallion':
      return (
        <svg viewBox="0 0 64 64" className="w-10 h-10 opacity-85" fill="none" stroke={color} strokeWidth="1.3">
          <circle cx="32" cy="32" r="19" />
          <circle cx="32" cy="32" r="13" strokeDasharray="3 3" />
          <path d="M32 18l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
        </svg>
      );
    case 'horizon':
      return (
        <svg viewBox="0 0 64 64" className="w-10 h-10 opacity-85" fill="none" stroke={color} strokeWidth="1.4">
          <circle cx="32" cy="30" r="11" />
          <line x1="10" y1="41" x2="54" y2="41" />
          <line x1="16" y1="47" x2="48" y2="47" strokeOpacity="0.6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-10 h-10 opacity-85" fill="none" stroke={color} strokeWidth="1.3">
          <rect x="15" y="15" width="34" height="34" />
          <rect x="22" y="22" width="20" height="20" transform="rotate(45 32 32)" />
        </svg>
      );
  }
}

export function BookCover({ book, locale, className = '' }: BookCoverProps) {
  const [imgError, setImgError] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 260,
    damping: 24,
  });
  const smoothRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 260,
    damping: 24,
  });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  if (book.imageUrl && !imgError) {
    return (
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: 900 }}
        className={`relative w-full aspect-[3/4] overflow-hidden bg-[#ECE8DF] ${className}`}
      >
        <motion.div
          style={{
            rotateX: smoothRotateX,
            rotateY: smoothRotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full h-full"
        >
          <img
            src={book.imageUrl}
            alt={book.title[locale]}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 900 }}
      className={`relative w-full aspect-[3/4] overflow-hidden bg-gradient-to-b from-[#EFECE4] to-[#E4DFD4] flex flex-col items-center justify-center p-6 sm:p-8 select-none ${className}`}
    >
      {/* Tactile clothbound hardcover composition with subtle 3D tilt */}
      <motion.div
        style={{
          backgroundColor: book.coverStyle.bg,
          color: book.coverStyle.text,
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-[74%] h-[84%] rounded-[3px] shadow-[0_14px_26px_-10px_rgba(25,24,22,0.28),0_2px_6px_rgba(25,24,22,0.12)] transition-transform duration-300 ease-out group-hover:-translate-y-1 flex flex-col justify-between p-4 sm:p-5 overflow-hidden"
      >
        {/* Spine crease highlight */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 start-0 w-3 bg-gradient-to-r from-black/18 via-white/10 to-transparent pointer-events-none"
        />

        {/* Hairline inner embossed frame */}
        <div
          aria-hidden="true"
          className="absolute inset-2.5 border pointer-events-none opacity-35"
          style={{ borderColor: book.coverStyle.accent }}
        />

        {/* Hover sheen sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />

        <div className="relative z-10 text-center pt-1">
          <p
            className="text-[10px] tracking-[0.12em] uppercase opacity-75 truncate"
            style={{ color: book.coverStyle.text }}
          >
            {book.author[locale]}
          </p>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center gap-3 my-auto px-1">
          <MotifGlyph motif={book.coverStyle.motif} color={book.coverStyle.accent} />
          <h4 className="font-editorial text-base sm:text-lg leading-snug font-semibold line-clamp-3">
            {book.title[locale]}
          </h4>
        </div>

        <div className="relative z-10 text-center pb-0.5">
          <span
            className="text-[9px] tracking-[0.1em] uppercase opacity-65 block truncate"
            style={{ color: book.coverStyle.text }}
          >
            {book.publisher[locale]}
          </span>
        </div>
      </motion.div>

      {/* Subtle travertine plinth base */}
      <div
        aria-hidden="true"
        className="w-[82%] h-2.5 mt-1 rounded-xs bg-[#D8D1C2] shadow-xs"
      />
    </div>
  );
}
