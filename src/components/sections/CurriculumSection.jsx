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

export default function CurriculumSection() {
  const [selectedWeek, setSelectedWeek] = useState(1);
  const activePhase = Math.ceil(selectedWeek / 7);
  const weekDetails = getWeekDetails(selectedWeek);
  const weekIconImg = getWeekIcon(selectedWeek);

  return (
    <section id="curriculum" className="section section-white">
      <div className="container">
        <div className="section-header-center">
          <motion.span
            className="eyebrow"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            STRUCTURED LEARNING JOURNEY
          </motion.span>
          <AnimatedText
            as="h2"
            className="section-heading"
            text="Where Little Minds Discover the World of Math"
            stagger={0.04}
          />
          <AnimatedText
            as="p"
            className="section-subtitle"
            text="A thoughtful, progressive learning path designed to build foundational math concepts step by step."
            stagger={0.022}
            delay={0.08}
          />
        </div>

        <div className="curriculum-card">
          <div className="curriculum-grid">
            {PHASES.map((phase, rowIdx) => {
              const isPhaseActive = activePhase === phase.id;
              return (
                <motion.div
                  key={phase.id}
                  className={`curriculum-row ${isPhaseActive ? 'is-active-row' : ''}`}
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
                    className={`phase-cell phase-cell--${phase.id} ${
                      isPhaseActive ? 'is-active' : ''
                    }`}
                    aria-pressed={isPhaseActive}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="phase-num">{phase.id}</span>
                    <strong className="phase-title">{phase.title}</strong>
                    <span className="phase-range">{phase.range}</span>
                  </motion.button>

                  {phase.weeks.map((weekNum) => {
                    const isActive = selectedWeek === weekNum;
                    const formatted = String(weekNum).padStart(2, '0');
                    return (
                      <motion.button
                        key={weekNum}
                        type="button"
                        onClick={() => setSelectedWeek(weekNum)}
                        className={`week-cell ${isActive ? 'is-active' : ''}`}
                        aria-pressed={isActive}
                        whileTap={{ scale: 0.96 }}
                      >
                        <span className="week-timeline" aria-hidden="true">
                          <span className="week-node" />
                        </span>
                        <span className="week-label">WEEK</span>
                        <span className="week-num">{formatted}</span>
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
              className="curriculum-detail"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              <div className="curriculum-detail-left">
                <svg
                  className="week-deco-arcs"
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
                <span className="week-deco-dot week-deco-dot--1" aria-hidden="true" />
                <span className="week-deco-dot week-deco-dot--2" aria-hidden="true" />
                <span className="week-deco-dot week-deco-dot--3" aria-hidden="true" />
                <span className="week-deco-dot week-deco-dot--4" aria-hidden="true" />
                <span className="week-deco-dot week-deco-dot--5" aria-hidden="true" />

                {weekIconImg && (
                  <motion.img
                    src={weekIconImg}
                    alt={weekDetails.label}
                    className="week-detail-img"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.32, ease: EASE_OUT }}
                  />
                )}
                <div className="week-detail-meta">
                  <span className="eyebrow-sm">{weekDetails.phaseLabel}</span>
                  <motion.h3
                    className="week-detail-title"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
                  >
                    {weekDetails.label}
                  </motion.h3>
                </div>
              </div>

              <div className="curriculum-detail-right">
                <motion.h4
                  className="topics-heading"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT }}
                >
                  Topics this week
                </motion.h4>
                <motion.ol
                  className="topics-grid"
                  variants={staggerContainer(0.04)}
                  initial="hidden"
                  animate="visible"
                >
                  {weekDetails.topics.map((topic, idx) => (
                    <motion.li
                      key={topic}
                      className="topic-item"
                      variants={staggerItem}
                    >
                      <span className="topic-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="topic-text">{topic}</span>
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
