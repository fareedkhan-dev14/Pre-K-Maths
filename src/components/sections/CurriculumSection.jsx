import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PHASES, getWeekDetails } from '../../data/landingData';
import { AnimatedText } from '../ScrollReveal';
import {
  EASE_OUT,
  VIEWPORT_CONFIG,
  fadeInUp,
  staggerContainer,
  staggerItem,
} from '../../utils/animations';

const weekIconModules = import.meta.glob(
  '../../assets/images/**/week-*.png',
  { eager: true, import: 'default' }
);

function getWeekIcon(weekNumber) {
  const match = Object.entries(weekIconModules).find(([path]) =>
    path.endsWith(`/week-${weekNumber}.png`)
  );
  return match ? match[1] : undefined;
}

const PHASE_BG_MAP = {
  1: 'bg-[#eef6fd]',
  2: 'bg-[#deeeff]',
  3: 'bg-[#cde4fd]',
  4: 'bg-[#bcd9fc]',
};

export default function CurriculumSection() {
  const [selectedWeek, setSelectedWeek] = useState(1);
  const activePhase = Math.ceil(selectedWeek / 7);
  const weekDetails = getWeekDetails(selectedWeek);
  const weekIconImg = getWeekIcon(selectedWeek);

  return (
    <section id="curriculum" className="py-[5.5rem] max-[720px]:py-14 bg-white">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4">
        <div className="text-center mb-12">
          <motion.span
            className="inline-block font-rounded text-[16px] font-normal tracking-[0.08em] uppercase text-brand-blue mb-3"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            STRUCTURED LEARNING JOURNEY
          </motion.span>
          <AnimatedText
            as="h2"
            className="text-[clamp(1.85rem,4.3vw,3.3rem)] font-semibold leading-[1.12] text-navy mb-4 tracking-[-0.015em]"
            text="Where Little Minds Discover the World of Math"
            stagger={0.04}
          />
          <AnimatedText
            as="p"
            className="max-w-[620px] mx-auto font-helvetica font-normal text-text-muted text-[0.975rem]"
            text="A thoughtful, progressive learning path designed to build foundational math concepts step by step."
            stagger={0.022}
            delay={0.08}
          />
        </div>

        <div className="bg-white border border-border-brand rounded-[1.25rem] overflow-hidden shadow-[0_12px_32px_-12px_rgba(11,44,85,0.1)]">
          <div className="flex flex-col max-[960px]:overflow-x-auto max-[960px]:[-webkit-overflow-scrolling:touch]">
            {PHASES.map((phase, rowIdx) => {
              const isPhaseActive = activePhase === phase.id;
              return (
                <motion.div
                  key={phase.id}
                  className="grid grid-cols-[1.55fr_repeat(7,1fr)] max-[960px]:min-w-[720px] max-[960px]:grid-cols-[1.35fr_repeat(7,1fr)] border-b border-border-brand"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{
                    duration: 0.85,
                    delay: rowIdx * 0.08,
                    ease: EASE_OUT,
                  }}
                >
                  <motion.button
                    type="button"
                    onClick={() => setSelectedWeek(phase.weeks[0])}
                    className={`flex flex-col items-start justify-center gap-[0.15rem] py-[0.95rem] px-[1.15rem] border-0 border-r border-border-brand text-left cursor-pointer transition-[filter,box-shadow] duration-150 hover:brightness-[0.97] ${
                      PHASE_BG_MAP[phase.id] || 'bg-[#eef6fd]'
                    } ${isPhaseActive ? 'shadow-[inset_4px_0_0_var(--color-brand-blue)]' : ''}`}
                    aria-pressed={isPhaseActive}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-[1.75rem] font-extrabold text-[#f97316] leading-none mb-[0.2rem]">
                      {phase.id}
                    </span>
                    <strong className="block text-[1.05rem] text-navy">
                      {phase.title}
                    </strong>
                    <span className="block font-helvetica font-normal text-[0.85rem] text-text-muted">
                      {phase.range}
                    </span>
                  </motion.button>

                  {phase.weeks.map((weekNum) => {
                    const isActive = selectedWeek === weekNum;
                    const formatted = String(weekNum).padStart(2, '0');
                    return (
                      <motion.button
                        key={weekNum}
                        type="button"
                        onClick={() => setSelectedWeek(weekNum)}
                        className={`relative flex flex-col justify-center aspect-square pt-8 px-[0.9rem] pb-[0.85rem] border-0 border-r border-[#eef3f9] last:border-r-0 text-left cursor-pointer transition-[background-color,color] duration-150 ${
                          isActive
                            ? 'bg-[#1369d6] text-white'
                            : 'bg-white hover:bg-[#e8f1fc]'
                        }`}
                        aria-pressed={isActive}
                        whileTap={{ scale: 0.96 }}
                      >
                        <span
                          className={`absolute top-[0.95rem] left-0 right-0 h-[1.5px] pointer-events-none ${
                            isActive ? 'bg-transparent' : 'bg-[#93c5fd]'
                          }`}
                          aria-hidden="true"
                        >
                          <span
                            className={`absolute top-1/2 left-[0.9rem] -translate-y-1/2 w-[9px] h-[9px] rounded-[2px] border-[1.5px] bg-white ${
                              isActive ? 'border-white' : 'border-[#60a5fa]'
                            }`}
                          />
                        </span>
                        <span
                          className={`text-[10px] font-medium tracking-[0.04em] mb-[0.15rem] ${
                            isActive ? 'text-white/[0.88]' : 'text-brand-blue'
                          }`}
                        >
                          WEEK
                        </span>
                        <span
                          className={`text-[30px] font-bold leading-[1.05] ${
                            isActive ? 'text-white' : 'text-navy'
                          }`}
                        >
                          {formatted}
                        </span>
                      </motion.button>
                    );
                  })}
                </motion.div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedWeek}
              className="grid grid-cols-[0.95fr_1.25fr] max-[960px]:grid-cols-1 items-stretch"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              <div className="relative overflow-hidden flex items-center gap-6 max-[480px]:gap-4 py-8 px-9 max-[480px]:p-5 bg-[#eef6fd]">
                <svg
                  className="absolute top-0 left-0 pointer-events-none"
                  width="130"
                  height="130"
                  viewBox="0 0 130 130"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="0"
                    cy="0"
                    r="86"
                    stroke="#bfdbfe"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="106"
                    stroke="#bfdbfe"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                </svg>
                <span className="absolute top-[18px] right-[18px] w-[14px] h-[14px] rounded-full bg-[#bfdbfe] pointer-events-none" aria-hidden="true" />
                <span className="absolute top-[48px] left-[42%] w-[11px] h-[11px] rounded-full bg-[#f3ead8] pointer-events-none" aria-hidden="true" />
                <span className="absolute bottom-[20px] left-[16%] w-[11px] h-[11px] rounded-full bg-[#ddd6e8] pointer-events-none" aria-hidden="true" />
                <span className="absolute bottom-[22px] left-[62%] w-[11px] h-[11px] rounded-full bg-[#ddd6e8] pointer-events-none" aria-hidden="true" />
                <span className="absolute bottom-[48px] right-[32px] w-[11px] h-[11px] rounded-full bg-[#f5d8c8] pointer-events-none" aria-hidden="true" />

                {weekIconImg && (
                  <motion.img
                    src={weekIconImg}
                    alt={weekDetails.label}
                    className="relative z-[1] w-[140px] h-[140px] max-[480px]:w-[88px] max-[480px]:h-[88px] object-contain bg-transparent shrink-0"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.32, ease: EASE_OUT }}
                  />
                )}
                <div className="relative z-[1]">
                  <span className="block font-rounded text-[0.7rem] font-normal tracking-[0.07em] text-brand-blue mb-[0.2rem]">
                    {weekDetails.phaseLabel}
                  </span>
                  <motion.h3
                    className="text-[1.85rem] max-[480px]:text-[1.4rem] font-bold text-navy"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
                  >
                    {weekDetails.label}
                  </motion.h3>
                </div>
              </div>

              <div className="py-8 px-9 max-[480px]:p-5 bg-white">
                <motion.h4
                  className="font-helvetica text-[0.95rem] font-bold text-navy mb-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT }}
                >
                  Topics this week
                </motion.h4>
                <motion.ol
                  className="list-none grid grid-cols-2 grid-flow-col grid-rows-[repeat(3,auto)] max-[720px]:grid-cols-1 max-[720px]:grid-flow-row max-[720px]:grid-rows-none gap-x-8 gap-y-0"
                  variants={staggerContainer(0.04)}
                  initial="hidden"
                  animate="visible"
                >
                  {weekDetails.topics.map((topic, idx) => (
                    <motion.li
                      key={topic}
                      className="flex items-center gap-3 py-[0.7rem] border-b border-[#eef3f9] font-rounded text-[0.88rem] text-navy font-medium"
                      variants={staggerItem}
                    >
                      <span className="text-[0.78rem] font-bold text-brand-blue shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{topic}</span>
                    </motion.li>
                  ))}
                </motion.ol>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
