import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { Locale } from '../types/library';

interface LiteraryLeafQuote {
  id: string;
  author: { fr: string; ar: string };
  quote: { fr: string; ar: string };
  x: number;
  y: number;
}

const TREE_QUOTES: LiteraryLeafQuote[] = [
  {
    id: 'dib',
    author: { fr: 'Mohammed Dib', ar: 'محمد ديب' },
    quote: {
      fr: '« Chaque livre ouvert est une fenêtre qui refuse le silence. »',
      ar: '«كل كتابٍ يُفتح هو نافذةٌ تأبى الصمت.»',
    },
    x: 112,
    y: 112,
  },
  {
    id: 'darwich',
    author: { fr: 'Mahmoud Darwich', ar: 'محمود درويش' },
    quote: {
      fr: '« Sur cette terre, les mots plantent des vergers là où le vent passe. »',
      ar: '«على هذه الأرض، تزرع الكلمات بساتين حيثما مرّ الريح.»',
    },
    x: 205,
    y: 72,
  },
  {
    id: 'djebar',
    author: { fr: 'Assia Djebar', ar: 'آسيا جبار' },
    quote: {
      fr: '« Écrire, c’est écouter battre la mémoire entre deux langues sœurs. »',
      ar: '«الكتابة هي الإصغاء لنبض الذاكرة بين لغتين شقيقتين.»',
    },
    x: 298,
    y: 108,
  },
  {
    id: 'khaldoun',
    author: { fr: 'Ibn Khaldoun', ar: 'ابن خلدون' },
    quote: {
      fr: '« Les cités vivent par la transmission des lettres et des arts. »',
      ar: '«تزدهر الحواضر بتناقل المعارف والآداب بين الأجيال.»',
    },
    x: 158,
    y: 158,
  },
  {
    id: 'camus',
    author: { fr: 'Albert Camus', ar: 'ألبير كامو' },
    quote: {
      fr: '« Au milieu de l’hiver, j’ai découvert en moi un invincible été. »',
      ar: '«في عمق الشتاء، اكتشفتُ في داخلي صيفاً لا يُقهر.»',
    },
    x: 254,
    y: 154,
  },
];

const AMBIENT_LEAVES = [
  { cx: 88, cy: 132, r: -28 },
  { cx: 126, cy: 96, r: 12 },
  { cx: 152, cy: 76, r: -18 },
  { cx: 184, cy: 52, r: 14 },
  { cx: 234, cy: 52, r: -10 },
  { cx: 274, cy: 80, r: 22 },
  { cx: 326, cy: 120, r: 34 },
  { cx: 342, cy: 142, r: 18 },
  { cx: 74, cy: 152, r: -42 },
  { cx: 186, cy: 122, r: 24 },
  { cx: 236, cy: 122, r: -24 },
];

export function InteractiveLiteraryTree({ locale }: { locale: Locale }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeQuote = TREE_QUOTES[activeIndex];

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative w-full max-w-[420px]">
        <svg
          viewBox="0 0 420 340"
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label={
            locale === 'fr'
              ? "Illustration botanique de L'Arbre à Dires"
              : 'رسم فني لشجرة الأقوال'
          }
        >
          <defs>
            <radialGradient id="canopy-glow" cx="50%" cy="42%" r="50%">
              <stop offset="0%" stopColor="#2A6B4E" stopOpacity="0.52" />
              <stop offset="70%" stopColor="#174432" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0E241C" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="trunk-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C69C4E" />
              <stop offset="65%" stopColor="#9D7737" />
              <stop offset="100%" stopColor="#6D5022" />
            </linearGradient>
          </defs>

          {/* Breathing canopy glow */}
          <motion.circle
            cx="210"
            cy="138"
            r="135"
            fill="url(#canopy-glow)"
            animate={{ scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '210px', originY: '138px' }}
          />

          {/* Ornamental botanical arch drawing in */}
          <motion.path
            d="M 65 295 A 155 155 0 1 1 355 295"
            fill="none"
            stroke="#C69C4E"
            strokeOpacity="0.3"
            strokeWidth="1"
            strokeDasharray="3 5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Roots growing outward */}
          <g stroke="url(#trunk-grad)" strokeLinecap="round" fill="none">
            {[
              { d: 'M210 282 C194 294, 172 302, 134 306', w: 2.4, o: 0.85, delay: 0.1 },
              { d: 'M210 282 C226 294, 248 302, 286 306', w: 2.4, o: 0.85, delay: 0.1 },
              { d: 'M204 286 C192 299, 182 310, 162 316', w: 1.5, o: 0.65, delay: 0.2 },
              { d: 'M216 286 C228 299, 238 310, 258 316', w: 1.5, o: 0.65, delay: 0.2 },
              { d: 'M210 284 L210 318', w: 1.4, o: 0.55, delay: 0.15 },
            ].map((root, i) => (
              <motion.path
                key={i}
                d={root.d}
                strokeWidth={root.w}
                opacity={root.o}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: root.delay, ease: [0.16, 1, 0.3, 1] }}
              />
            ))}
          </g>

          {/* Main Trunk & Branches growing upward */}
          <g stroke="url(#trunk-grad)" strokeLinecap="round" fill="none">
            <motion.path
              d="M210 286 C208 250, 206 218, 210 178"
              strokeWidth="6.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            />
            {[
              { d: 'M208 214 C178 192, 146 172, 108 122', w: 3.2, delay: 0.28 },
              { d: 'M168 184 C156 154, 154 128, 160 96', w: 2.2, delay: 0.42 },
              { d: 'M142 162 C112 162, 90 156, 68 140', w: 1.8, delay: 0.48 },
              { d: 'M210 184 C205 144, 204 112, 206 68', w: 3.2, delay: 0.32 },
              { d: 'M208 140 C186 112, 178 90, 178 60', w: 1.9, delay: 0.48 },
              { d: 'M208 134 C228 108, 242 88, 250 58', w: 1.9, delay: 0.5 },
              { d: 'M211 210 C244 188, 274 166, 304 116', w: 3.2, delay: 0.3 },
              { d: 'M250 182 C264 150, 266 124, 260 94', w: 2.2, delay: 0.44 },
              { d: 'M276 158 C306 156, 330 148, 352 130', w: 1.8, delay: 0.52 },
            ].map((branch, i) => (
              <motion.path
                key={i}
                d={branch.d}
                strokeWidth={branch.w}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, delay: branch.delay, ease: [0.16, 1, 0.3, 1] }}
              />
            ))}
          </g>

          {/* Ambient Botanical Leaves blooming & swaying */}
          <g fill="#2E7553" stroke="#C69C4E" strokeOpacity="0.45" strokeWidth="0.7">
            {AMBIENT_LEAVES.map((leaf, i) => (
              <motion.path
                key={i}
                d={`M ${leaf.cx} ${leaf.cy} c 6 -10, 16 -10, 22 0 c -6 10, -16 10, -22 0 Z`}
                style={{ originX: `${leaf.cx}px`, originY: `${leaf.cy}px` }}
                initial={{ scale: 0, opacity: 0, rotate: leaf.r }}
                animate={{
                  scale: 1,
                  opacity: 0.8,
                  rotate: [leaf.r, leaf.r + (i % 2 === 0 ? 5 : -5), leaf.r],
                }}
                transition={{
                  scale: { duration: 0.5, delay: 0.55 + i * 0.04, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.4, delay: 0.55 + i * 0.04 },
                  rotate: {
                    duration: 4.2 + (i % 3),
                    delay: 0.9,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
              />
            ))}
          </g>

          {/* Interactive Clickable Quote Leaves */}
          {TREE_QUOTES.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <g
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={item.author[locale]}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
              >
                {isSelected && (
                  <motion.circle
                    cx={item.x}
                    cy={item.y}
                    r={22}
                    fill="none"
                    stroke="#D7B674"
                    strokeWidth="1.2"
                    initial={{ scale: 0.8, opacity: 0.7 }}
                    animate={{ scale: [0.92, 1.28, 0.92], opacity: [0.65, 0.15, 0.65] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ originX: `${item.x}px`, originY: `${item.y}px` }}
                  />
                )}

                <motion.g
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: isSelected ? 1.18 : 1,
                    opacity: 1,
                    y: isSelected ? -3 : 0,
                  }}
                  whileHover={{ scale: isSelected ? 1.24 : 1.12 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{
                    scale: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
                    opacity: { duration: 0.4, delay: 0.7 + idx * 0.06 },
                  }}
                  style={{ originX: `${item.x}px`, originY: `${item.y}px` }}
                >
                  <circle
                    cx={item.x}
                    cy={item.y}
                    r={isSelected ? 17 : 13}
                    fill={isSelected ? '#C69C4E' : '#184A36'}
                    stroke="#F7F3EA"
                    strokeOpacity={isSelected ? 0.95 : 0.45}
                    strokeWidth={isSelected ? 1.8 : 1}
                  />
                  <path
                    d={`M ${item.x - 5} ${item.y + 4} Q ${item.x} ${item.y - 6} ${item.x + 6} ${item.y - 4} Q ${item.x + 4} ${item.y + 5} ${item.x - 5} ${item.y + 4} Z`}
                    fill={isSelected ? '#0E241C' : '#E6CFA0'}
                  />
                </motion.g>
              </g>
            );
          })}

          {/* Open book resting at the roots */}
          <motion.g
            transform="translate(178, 294)"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
          >
            <path
              d="M 4 14 C 16 10, 26 12, 32 16 C 38 12, 48 10, 60 14 L 62 24 C 48 20, 38 22, 32 26 C 26 22, 16 20, 2 24 Z"
              fill="#F7F3EA"
              stroke="#C69C4E"
              strokeWidth="1.2"
            />
            <line x1="32" y1="16" x2="32" y2="26" stroke="#C69C4E" strokeWidth="1" />
          </motion.g>
        </svg>
      </div>

      {/* Interactive Quote Card below the Canopy */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.45 }}
        className="w-full max-w-md -mt-2 bg-[#143327]/90 border border-[#C69C4E]/35 rounded-xl px-5 py-4 backdrop-blur-xs"
      >
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="text-[11px] uppercase tracking-[0.12em] text-[#D7B674] font-medium">
            {locale === 'fr' ? 'Feuille à dires' : 'ورقة من شجرة الأقوال'}
          </span>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % TREE_QUOTES.length)}
            className="text-[11px] text-[#F7F3EA]/80 hover:text-[#D7B674] underline underline-offset-4 cursor-pointer transition-colors"
          >
            {locale === 'fr' ? 'Cueillir une autre parole' : 'اقطف قولاً آخر'}
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeQuote.id}-${locale}`}
            initial={{ opacity: 0, y: 8, filter: 'blur(3px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-1.5"
          >
            <p className="font-editorial text-lg sm:text-[1.2rem] italic text-[#FAF6EC] leading-snug">
              {activeQuote.quote[locale]}
            </p>
            <p className="text-xs text-[#D7B674] font-medium">
              — {activeQuote.author[locale]}
            </p>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export function BotanicalBranchDivider({ dark = false }: { dark?: boolean }) {
  const stroke = dark ? '#C69C4E' : '#1B4332';
  const opacity = dark ? 0.45 : 0.28;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center justify-center py-2"
      aria-hidden="true"
    >
      <div className="h-[1px] flex-1 bg-[#E4DEC9]/60 max-w-[140px]" />
      <svg
        viewBox="0 0 80 24"
        className="w-16 h-5 mx-3 shrink-0"
        fill="none"
        stroke={stroke}
        strokeOpacity={opacity}
        strokeWidth="1.2"
      >
        <path d="M6 12 H74" strokeLinecap="round" />
        <path
          d="M40 12 C34 4, 24 4, 22 12 C28 14, 34 14, 40 12 Z"
          fill={stroke}
          fillOpacity={opacity * 0.45}
        />
        <path
          d="M40 12 C46 20, 56 20, 58 12 C52 10, 46 10, 40 12 Z"
          fill={stroke}
          fillOpacity={opacity * 0.45}
        />
        <circle cx="40" cy="12" r="2.2" fill={stroke} fillOpacity={opacity} />
      </svg>
      <div className="h-[1px] flex-1 bg-[#E4DEC9]/60 max-w-[140px]" />
    </motion.div>
  );
}
