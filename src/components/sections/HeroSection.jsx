import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import StoreBadges from '../StoreBadges';
import { AnimatedLines } from '../ScrollReveal';
import { useApp } from '../../context/AppContext';
import { LANGUAGES } from '../../data/translations';
import heroBanner1 from '../../assets/images/hero-banner1.png';
import heroBanner2 from '../../assets/images/hero-banner2.png';
import {
  EASE_OUT,
  dropdownMenu,
  fadeInUp,
} from '../../utils/animations';

// The banner PNGs ship with transparent rounded corners (40px at their
// native size). The card's clip and shadow must follow that exact curve,
// otherwise the page background shows as pale wedges at the corners. A
// percentage radius keeps it matched while the cards animate between sizes.
const BAKED_CORNER_RADIUS = 40;
const cornerRadius = (width, height) =>
  `${((BAKED_CORNER_RADIUS / width) * 100).toFixed(2)}% / ${((BAKED_CORNER_RADIUS / height) * 100).toFixed(2)}%`;

const HERO_SLIDES = [
  {
    src: heroBanner1,
    radius: cornerRadius(322, 432),
  },
  {
    src: heroBanner2,
    radius: cornerRadius(269, 360),
  },
];

export default function HeroSection() {
  const { selectedLang, setSelectedLang, isRtl, t } = useApp();
  const [langOpen, setLangOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const dropdownRef = useRef(null);
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const currentLangObj =
    LANGUAGES.find((l) => l.id === selectedLang) || LANGUAGES[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const shapeY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 60],
  );

  useEffect(() => {
    function handleOutsideClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, []);

  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      id="home"
      className="relative bg-hero-bg pt-6 rtl:pt-2 pb-20 rtl:pb-12 max-[480px]:pb-14 overflow-hidden"
      ref={sectionRef}
    >
      <motion.div
        className="absolute -top-[50px] -end-[45px] w-[clamp(180px,32vw,353px)] h-[clamp(180px,32vw,353px)] rounded-full bg-[#dfecfa] pointer-events-none"
        aria-hidden="true"
        style={{ y: shapeY }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: EASE_OUT }}
      />
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4">
        <div className="flex justify-end mb-6 rtl:mb-1">
          <div className="relative" ref={dropdownRef}>
            <motion.button
              type="button"
              className="inline-flex items-center gap-[0.4rem] py-[0.35rem] px-[0.8rem] rounded-full border border-border-brand bg-white text-navy text-[0.8rem] font-buckin font-semibold cursor-pointer transition-colors duration-150 hover:border-brand-blue"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label={t.hero.selectLangAria}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
            >
              <span>{currentLangObj.nativeLabel}</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-150 ${langOpen ? 'rotate-180' : ''}`}
              />
            </motion.button>

            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  className="absolute top-[calc(100%+0.4rem)] end-0 min-w-[160px] list-none font-buckin bg-white border border-border-brand rounded-xl p-[0.35rem] shadow-[0_12px_24px_-8px_rgba(0,49,94,0.15)] z-20"
                  role="listbox"
                  aria-label={t.hero.selectLangAria}
                  variants={dropdownMenu}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  {LANGUAGES.map((lang) => (
                    <li key={lang.id}>
                      <button
                        type="button"
                        className={`flex items-center justify-between w-full py-[0.45rem] px-[0.65rem] border-0 rounded-lg bg-transparent text-[0.82rem] cursor-pointer text-start hover:bg-hero-bg ${
                          selectedLang === lang.id
                            ? 'text-brand-blue font-semibold bg-[#eff6ff]'
                            : 'text-navy font-medium'
                        }`}
                        onClick={() => {
                          setSelectedLang(lang.id);
                          setLangOpen(false);
                        }}
                      >
                        <span>
                          {lang.id === 'Urdu' ? 'اردو (Urdu)' : lang.label}
                        </span>
                        {selectedLang === lang.id && <Check size={14} />}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] max-[960px]:grid-cols-1 items-center gap-12 max-[960px]:gap-10 relative z-[1]">
          <div className="min-w-0">
            <AnimatedLines
              key={selectedLang}
              as="h1"
              className="text-[clamp(1.95rem,4.3vw,3.3rem)] rtl:text-[clamp(2rem,3.6vw,2.875rem)] font-semibold rtl:font-bold leading-[1.12] rtl:leading-[2.05] tracking-[-0.015em] text-navy mb-[1.1rem] rtl:mb-2"
              stagger={0.16}
              lines={[
                t.hero.line1,
                <span key="accent" className="text-brand-blue">
                  {t.hero.line2Accent}
                </span>,
                t.hero.line3,
              ]}
            />
            <motion.p
              className="font-helvetica text-[1.05rem] rtl:text-[1.125rem] rtl:leading-[2.25] font-normal text-text-muted mb-8 rtl:mb-6"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.42, duration: 0.9, ease: EASE_OUT }}
            >
              {t.hero.subtitlePrefix}
              <strong>{t.hero.subtitleAge}</strong>
              {t.hero.subtitleSuffix}
            </motion.p>
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.56, duration: 0.9, ease: EASE_OUT }}
            >
              <StoreBadges />
            </motion.div>
          </div>

          <motion.div
            className="relative w-full aspect-[1.36/1]"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isFront = idx === activeSlide;

              return (
                <motion.div
                  key={slide.src}
                  className="absolute isolate overflow-hidden cursor-pointer will-change-transform"
                  style={{ borderRadius: slide.radius }}
                  initial={false}
                  animate={{
                    left: isRtl
                      ? isFront
                        ? '45%'
                        : '0%'
                      : isFront
                      ? '0%'
                      : '60%',
                    top: isFront ? '0%' : '13.5%',
                    width: isFront ? '55%' : '40%',
                    height: isFront ? '100%' : '73%',
                    scale: isFront ? 1 : 0.96,
                    zIndex: isFront ? 2 : 1,
                    boxShadow: isFront
                      ? '0 22px 42px -12px rgba(11, 44, 85, 0.2)'
                      : '0 14px 28px -12px rgba(11, 44, 85, 0.14)',
                  }}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.3 : 1.05,
                    ease: EASE_OUT,
                    zIndex: { duration: 0 },
                  }}
                  onClick={nextSlide}
                >
                  <img
                    src={slide.src}
                    alt={t.hero.slidesAlt[idx]}
                    className="block w-full h-full object-cover select-none"
                    draggable={false}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}