import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import StoreBadges from "../StoreBadges";
import { AnimatedLines, Parallax } from "../ScrollReveal";
import heroBanner1 from "../../assets/images/hero-banner1.png";
import heroBanner2 from "../../assets/images/hero-banner2.png";
import {
  EASE_OUT,
  dropdownMenu,
  fadeInUp,
  scaleIn,
  staggerContainer,
} from "../../utils/animations";

const LANGUAGES = ["English", "Spanish", "French", "Arabic"];

const HERO_SLIDES = [
  {
    src: heroBanner1,
    alt: "Child playing interactive Pre-K Math games on a tablet",
  },
  {
    src: heroBanner2,
    alt: "Pre-K Math mobile application preview on smartphone",
  },
];

export default function HeroSection() {
  const [selectedLang, setSelectedLang] = useState("English");
  const [langOpen, setLangOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const dropdownRef = useRef(null);
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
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
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, []);

  const primarySlide = HERO_SLIDES[activeSlide];
  const secondarySlide = HERO_SLIDES[(activeSlide + 1) % HERO_SLIDES.length];
  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      id="home"
      className="relative bg-hero-bg pt-6 pb-20 max-[480px]:pb-14 overflow-hidden"
      ref={sectionRef}
    >
      <motion.div
        className="absolute -top-[50px] -right-[45px] w-[clamp(180px,32vw,353px)] h-[clamp(180px,32vw,353px)] rounded-full bg-[#dfecfa] pointer-events-none"
        aria-hidden="true"
        style={{ y: shapeY }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: EASE_OUT }}
      />
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4">
        <div className="flex justify-end mb-6">
          <div className="relative" ref={dropdownRef}>
            <motion.button
              type="button"
              className="inline-flex items-center gap-[0.4rem] py-[0.35rem] px-[0.8rem] rounded-full border border-border-brand bg-white text-navy text-[0.8rem] font-semibold cursor-pointer transition-colors duration-150 hover:border-brand-blue"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
            >
              <span>{selectedLang}</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-150 ${langOpen ? "rotate-180" : ""}`}
              />
            </motion.button>

            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  className="absolute top-[calc(100%+0.4rem)] right-0 min-w-[140px] list-none bg-white border border-border-brand rounded-xl p-[0.35rem] shadow-[0_12px_24px_-8px_rgba(0,49,94,0.15)] z-20"
                  role="listbox"
                  aria-label="Select language"
                  variants={dropdownMenu}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  {LANGUAGES.map((lang) => (
                    <li key={lang}>
                      <button
                        type="button"
                        className={`flex items-center justify-between w-full py-[0.45rem] px-[0.65rem] border-0 rounded-lg bg-transparent text-[0.82rem] cursor-pointer text-left hover:bg-hero-bg ${
                          selectedLang === lang
                            ? "text-brand-blue font-semibold bg-[#eff6ff]"
                            : "text-navy font-medium"
                        }`}
                        onClick={() => {
                          setSelectedLang(lang);
                          setLangOpen(false);
                        }}
                      >
                        <span>{lang}</span>
                        {selectedLang === lang && <Check size={14} />}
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
              as="h1"
              className="text-[clamp(1.95rem,4.3vw,3.3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-navy mb-[1.1rem]"
              stagger={0.16}
              lines={[
                "Little Steps,",
                <span key="accent" className="text-brand-blue">
                  Big Math
                </span>,
                "Adventures!",
              ]}
            />
            <motion.p
              className="font-helvetica text-[1.05rem] font-normal text-text-muted mb-8"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.42, duration: 0.9, ease: EASE_OUT }}
            >
              Playful math for preschoolers aged <strong>3 – 5</strong>.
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
                  className="absolute rounded-3xl max-[480px]:rounded-2xl overflow-hidden cursor-pointer will-change-transform"
                  initial={false}
                  animate={{
                    left: isFront ? "0%" : "60%",
                    top: isFront ? "0%" : "13.5%",
                    width: isFront ? "55%" : "40%",
                    height: isFront ? "100%" : "73%",
                    scale: isFront ? 1 : 0.96,
                    zIndex: isFront ? 2 : 1,
                    boxShadow: isFront
                      ? "0 22px 42px -12px rgba(11, 44, 85, 0.2)"
                      : "0 14px 28px -12px rgba(11, 44, 85, 0.14)",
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
                    alt={slide.alt}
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
