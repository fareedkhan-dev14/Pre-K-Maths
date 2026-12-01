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
import { AnimatedImage, AnimatedLines, Parallax } from "../ScrollReveal";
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

export default function HeroSection() {
  const [selectedLang, setSelectedLang] = useState("English");
  const [langOpen, setLangOpen] = useState(false);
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

  return (
    <section id="home" className="hero-section" ref={sectionRef}>
      <motion.div
        className="hero-bg-shape"
        aria-hidden="true"
        style={{ y: shapeY }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: EASE_OUT }}
      />
      <div className="container">
        <div className="hero-top-bar">
          <div className="lang-dropdown" ref={dropdownRef}>
            <motion.button
              type="button"
              className="lang-pill"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
            >
              <span>{selectedLang}</span>
              <ChevronDown size={14} className={langOpen ? "is-rotated" : ""} />
            </motion.button>

            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  className="lang-menu"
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
                        className={`lang-option ${
                          selectedLang === lang ? "is-selected" : ""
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

        <div className="hero-grid">
          <div className="hero-content">
            <AnimatedLines
              as="h1"
              className="hero-title"
              stagger={0.16}
              lines={[
                "Little Steps,",
                <span key="accent" className="text-accent">
                  Big Math
                </span>,
                "Adventures!",
              ]}
            />
            <motion.p
              className="hero-subtitle"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.42, duration: 0.9, ease: EASE_OUT }}
            >
              Playful math for preschoolers aged <strong>3–5</strong>.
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
            className="hero-media"
            variants={staggerContainer(0.14, 0.15)}
            initial="hidden"
            animate="visible"
          >
            <Parallax offset={14}>
              <motion.div
                className="hero-card hero-card--primary"
                variants={scaleIn}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
              >
                <AnimatedImage
                  src={heroBanner1}
                  alt="Child playing interactive Pre-K Math games on a tablet"
                  immediate
                  delay={0.12}
                />
              </motion.div>
            </Parallax>
            <Parallax offset={26}>
              <motion.div
                className="hero-card hero-card--secondary"
                variants={scaleIn}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
              >
                <AnimatedImage
                  src={heroBanner2}
                  alt="Pre-K Math mobile application preview on smartphone"
                  immediate
                  delay={0.24}
                />
              </motion.div>
            </Parallax>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
