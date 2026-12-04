import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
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
  const { t, isRtl } = useApp();
  const [selectedWeek, setSelectedWeek] = useState(1);
  const activePhase = Math.ceil(selectedWeek / 7);
  const phaseIndex = (selectedWeek - 1) % 7;
  const weekDetails = {
    weekNumber: selectedWeek,
    label: t.curriculum.formatWeekLabel(selectedWeek),
    phaseLabel: t.curriculum.formatPhaseLabel(
      activePhase,
      t.curriculum.phaseRangesUpper[activePhase]
    ),
    topics: t.curriculum.weekTopicsByPhase[activePhase][phaseIndex],
  };
  const weekIconImg = getWeekIcon(selectedWeek);
  // Topics fill the two columns top-to-bottom (01–03 | 04–06).
  const topicRows = Math.ceil(weekDetails.topics.length / 2);

  const phaseButtonClass = (phaseId, isActive) => `
    flex flex-col items-start justify-center py-3 px-[1.25rem]
    border-0 border-e border-[#dde3ea]
    text-start cursor-pointer
    transition-[filter] duration-150 hover:brightness-[0.97]
    ${PHASE_BG_MAP[phaseId] || 'bg-[#eef6fd]'}
  `.trim();

  const weekButtonClass = (isActive) => `
    relative flex flex-col items-start justify-end
    min-h-[122px] pt-11 pb-4 px-[1.1rem]
    border-0 border-e border-[#dde3ea] last:border-e-0
    text-start cursor-pointer
    transition-[background-color,color] duration-150
    ${isActive ? 'bg-[#1369d6] text-white' : 'bg-white hover:bg-[#e8f1fc]'}
  `.trim();

  return (
    <section id="curriculum" className="py-[5.5rem] max-[720px]:py-14 rtl:min-[961px]:pt-[5.5rem] rtl:min-[961px]:pb-[10.5rem] bg-white">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4">
        <div className="text-center mb-12 rtl:min-[961px]:mb-6">
          <motion.span
            className="inline-block font-rounded text-[16px] rtl:text-[20px] rtl:leading-[1.9] font-normal tracking-[0.08em] uppercase text-brand-blue mb-3 rtl:mb-5"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {t.curriculum.eyebrow}
          </motion.span>
          <AnimatedText
            as="h2"
            className="text-[clamp(1.85rem,4.3vw,3.3rem)] rtl:text-[clamp(1.75rem,3.6vw,2.875rem)] font-semibold rtl:font-bold leading-[1.12] rtl:leading-[2.05] max-w-[760px] rtl:max-w-none mx-auto text-navy mb-4 rtl:mb-8 rtl:mt-3 rtl:min-[961px]:mt-6 tracking-[-0.015em]"
            text={t.curriculum.heading}
            stagger={0.04}
          />
          <AnimatedText
            as="p"
            className="max-w-[620px] mx-auto font-helvetica font-normal text-text-muted text-[0.975rem] rtl:text-[1.125rem] rtl:leading-[2.25]"
            text={t.curriculum.description}
            stagger={0.022}
            delay={0.08}
          />
        </div>

        <div className="bg-white border border-border-brand rounded-[1.25rem] overflow-hidden shadow-[0_12px_32px_-12px_rgba(11,44,85,0.1)]">
          <div className="overflow-x-auto -webkit-overflow-scrolling-touch">
            <div className="min-w-[852px] max-[1024px]:min-w-[756px] max-[768px]:min-w-[672px] max-[480px]:min-w-[600px]">
              {t.curriculum.phases.map((phase, rowIdx) => {
                const isPhaseActive = activePhase === phase.id;
                return (
                  <motion.div
                    key={phase.id}
                    className="grid grid-cols-[minmax(112px,1.3fr)_repeat(7,minmax(0,1fr))] border-b border-[#dde3ea]"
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
                      className={phaseButtonClass(phase.id, isPhaseActive)}
                      aria-pressed={isPhaseActive}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="text-[2.1rem] font-extrabold font-jakarta text-[#f97316] leading-none mb-2 rtl:mb-1">
                        {phase.id}
                      </span>
                      <strong className="block text-[1.1rem] rtl:text-[1.2rem] leading-tight rtl:leading-[1.7] text-navy whitespace-nowrap">
                        {phase.title}
                      </strong>
                      <span className="block font-helvetica font-normal text-[0.75rem] mt-1 rtl:mt-0 rtl:leading-[1.5] text-text-muted whitespace-nowrap">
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
                          className={weekButtonClass(isActive)}
                          aria-pressed={isActive}
                          whileTap={{ scale: 0.96 }}
                        >
                          <span
                            className={`absolute top-[1.35rem] left-0 right-0 h-px pointer-events-none ${isActive ? 'bg-transparent' : 'bg-[#4f95e6]'}`}
                            aria-hidden="true"
                          >
                            <span
                              className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-[2px] border bg-white ${isRtl && !isActive ? 'end-[0.6rem]' : 'start-[1rem]'} ${isActive ? 'border-white' : 'border-[#4f95e6] bg-[#eaf3fd]'}`}
                            />
                          </span>
                          <span
                            className={`text-[11px] rtl:text-[12px] rtl:leading-[1.6] font-medium tracking-[0.04em] mb-1 rtl:mb-0 ${isActive ? 'text-white/[0.88]' : 'text-brand-blue'}`}
                          >
                            {t.curriculum.weekLabel}
                          </span>
                          <span
                            className={`text-[36px] font-jakarta font-extrabold leading-[1.05] ${isActive ? 'text-white' : 'text-navy'}`}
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
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedWeek}
              className="grid grid-cols-[1.09fr_1fr] max-[960px]:grid-cols-1 items-stretch"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              <div className="relative overflow-hidden flex flex-row items-center justify-center gap-10 max-[480px]:gap-4 py-10 px-10 max-[480px]:p-6 bg-[#f1f7fe] min-h-[280px] max-[480px]:min-h-[180px]">
                <svg
                  className="absolute top-0 start-0 pointer-events-none rtl:-scale-x-100"
                  width="150"
                  height="150"
                  viewBox="0 0 150 150"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="0" cy="0" r="100" stroke="#bfdbfe" strokeWidth="1.5" strokeDasharray="4 4" />
                  <circle cx="0" cy="0" r="122" stroke="#bfdbfe" strokeWidth="1.5" strokeDasharray="4 4" />
                </svg>
                <span className="absolute top-[20px] right-[20px] w-[16px] h-[16px] rounded-full bg-[#bfdbfe] pointer-events-none rtl:left-[20px] rtl:right-auto" aria-hidden="true" />
                <span className="absolute top-[55px] left-[42%] w-[12px] h-[12px] rounded-full bg-[#f3ead8] pointer-events-none rtl:left-auto rtl:right-[42%]" aria-hidden="true" />
                <span className="absolute bottom-[25px] left-[16%] w-[12px] h-[12px] rounded-full bg-[#ddd6e8] pointer-events-none rtl:left-auto rtl:right-[16%]" aria-hidden="true" />
                <span className="absolute bottom-[25px] left-[62%] w-[12px] h-[12px] rounded-full bg-[#ddd6e8] pointer-events-none rtl:left-auto rtl:right-[62%]" aria-hidden="true" />
                <span className="absolute bottom-[55px] right-[35px] w-[12px] h-[12px] rounded-full bg-[#f5d8c8] pointer-events-none rtl:right-auto rtl:left-[35px]" aria-hidden="true" />

                {weekIconImg && (
                  <motion.img
                    src={weekIconImg}
                    alt={weekDetails.label}
                    className="relative z-[1] w-[160px] h-[160px] max-[480px]:w-[100px] max-[480px]:h-[100px] object-contain bg-transparent shrink-0"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.32, ease: EASE_OUT }}
                  />
                )}
                <div className="relative z-[1] text-start rtl:text-center">
                  <span className="block font-rounded text-[0.75rem] rtl:text-[0.8rem] rtl:leading-[1.8] font-normal tracking-[0.07em] uppercase text-navy mb-1 rtl:mb-0">
                    {weekDetails.phaseLabel}
                  </span>
                  <motion.h3
                    className="text-[2.75rem] leading-tight rtl:leading-[1.7] max-[480px]:text-[1.75rem] font-bold text-navy"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
                  >
                    {weekDetails.label}
                  </motion.h3>
                </div>
              </div>

              <div className="py-10 px-10 max-[480px]:p-6 rtl:min-[961px]:pt-7 rtl:min-[961px]:pb-3 bg-white">
                <motion.h4
                  className="font-helvetica text-[1rem] rtl:text-[1.25rem] rtl:leading-[1.8] font-bold text-navy pb-3 rtl:pb-2 border-b border-[#dde3ea]"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT }}
                >
                  {t.curriculum.topicsHeading}
                </motion.h4>
                <motion.ol
                  className="list-none grid grid-cols-1 sm:grid-cols-2 sm:grid-flow-col sm:grid-rows-[repeat(var(--topic-rows),auto)]"
                  style={{ '--topic-rows': topicRows }}
                  variants={staggerContainer(0.04)}
                  initial="hidden"
                  animate="visible"
                >
                  {weekDetails.topics.map((topic, idx) => (
                    <motion.li
                      key={topic}
                      className={`flex items-center gap-3 rtl:gap-4 py-[0.95rem] pe-2 rtl:pe-4 border-b border-[#dde3ea] font-rounded text-[0.9rem] rtl:text-[1.125rem] rtl:leading-[1.8] text-navy font-medium ${
                        idx % topicRows === topicRows - 1 ? 'sm:border-b-0' : ''
                      }`}
                      variants={staggerItem}
                    >
                      <span className="text-[0.85rem] font-bold font-jakarta text-brand-blue shrink-0 min-w-[1.5rem] rtl:min-w-[1.75rem] text-start">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="break-words">{topic}</span>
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