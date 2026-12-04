import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import learningActivitiesImg from '../../assets/images/learning-activities.png';
import screen1Img from '../../assets/images/screen-1.png';
import screen1TiltedImg from '../../assets/images/screen-1-tilted.png';
import screen2Img from '../../assets/images/screen-2.png';
import screen2StraightImg from '../../assets/images/screen-2-straight.png';
import screen3Img from '../../assets/images/screen-3.png';
import screen3TiltedImg from '../../assets/images/screen-3-tilted.png';
import screen4Img from '../../assets/images/screen-4.png';
import screen4TiltedImg from '../../assets/images/screen-4-tilted.png';
import { useApp } from '../../context/AppContext';
import {
  AnimatedImage,
  AnimatedLines,
  AnimatedText,
  Parallax,
} from '../ScrollReveal';
import {
  EASE_OUT,
  VIEWPORT_CONFIG,
  fadeInUp,
} from '../../utils/animations';

const SCREEN_PAIRS = [
  {
    front: {
      src: screen1Img,
      altKey: 'list',
      key: 'screen-1-front',
    },
    back: {
      src: screen2Img,
      altKey: 'quiz',
      key: 'screen-2-back',
    },
  },
  {
    front: {
      src: screen2StraightImg,
      altKey: 'quiz',
      key: 'screen-2-front',
    },
    back: {
      src: screen3TiltedImg,
      altKey: 'shapes',
      key: 'screen-3-back',
    },
  },
  {
    front: {
      src: screen3Img,
      altKey: 'shapes',
      key: 'screen-3-front',
    },
    back: {
      src: screen4TiltedImg,
      altKey: 'hints',
      key: 'screen-4-back',
    },
  },
  {
    front: {
      src: screen4Img,
      altKey: 'hints',
      key: 'screen-4-front',
    },
    back: {
      src: screen1TiltedImg,
      altKey: 'list',
      key: 'screen-1-back',
    },
  },
];

// Mobile cards: "start" shows the current screen, "end" the next screen (straight versions).
const MOBILE_CARDS = [
  { key: 'mobile-start', side: 'start', shift: 0 },
  { key: 'mobile-end', side: 'end', shift: 1 },
];

export default function ActivitiesSection() {
  const { selectedLang, isRtl, t } = useApp();
  // In Urdu the tilted back screen sits on the left, so motion is mirrored.
  const dir = isRtl ? -1 : 1;
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCREEN_PAIRS.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="activities" className="py-[5.5rem] max-[720px]:py-14 rtl:min-[961px]:pt-[6.1rem] rtl:min-[961px]:pb-[6.5rem] bg-white">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4">
        <div className="grid grid-cols-2 max-[960px]:grid-cols-1 items-center gap-14 max-[960px]:gap-10 mb-16 max-[720px]:mb-10 rtl:min-[961px]:mb-[6.6rem]">
          <div className="min-w-0 max-[960px]:order-last">
            <Parallax offset={20}>
              <AnimatedImage
                src={learningActivitiesImg}
                alt={t.activities.imageAlt}
                className="w-full max-w-[380px] max-[960px]:max-w-[340px] max-[480px]:max-w-[280px] aspect-square mx-0 me-auto max-[960px]:mx-auto rounded-3xl object-contain"
              />
            </Parallax>
          </div>

          <div className="min-w-0 max-w-[460px] max-[960px]:max-w-full w-full ms-auto max-[960px]:ms-0">
            <motion.span
              className="inline-block font-rounded text-[16px] rtl:text-[20px] rtl:leading-[1.9] font-normal tracking-[0.08em] uppercase text-brand-blue mb-3 rtl:mb-5"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
            >
              {t.activities.eyebrow}
            </motion.span>
            <AnimatedLines
              key={selectedLang}
              as="h2"
              className="text-[clamp(1.85rem,4.3vw,3.3rem)] rtl:text-[clamp(1.75rem,3.6vw,2.875rem)] font-semibold rtl:font-bold leading-[1.12] rtl:leading-[2.05] text-navy mb-4 rtl:mb-8 rtl:mt-3 tracking-[-0.015em]"
              lines={t.activities.headingLines}
            />
            <AnimatedText
              as="p"
              className="font-helvetica font-normal text-text-muted text-base rtl:text-[1.125rem] rtl:leading-[2.25] max-w-[460px] max-[960px]:max-w-full"
              text={t.activities.description}
              stagger={0.022}
              delay={0.08}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 max-[960px]:grid-cols-1 items-center gap-14 max-[960px]:gap-10">
          <div className="flex flex-col max-w-[340px] max-[960px]:max-w-full w-full font-helvetica">
            {t.activities.features.map((item, idx) => (
              <motion.div
                key={item.num}
                className="flex items-center gap-5 rtl:gap-6 max-[480px]:gap-[0.9rem] py-[1.1rem] rtl:py-[0.8rem] max-[480px]:py-[0.95rem] rtl:ps-4 border-b border-[#e9eff7] rtl:border-[#dde3ea] rtl:first:border-t transition-[transform,border-color] duration-200 hover:translate-x-1 rtl:hover:-translate-x-1 hover:border-b-[#c7dbf4]"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.08,
                  ease: EASE_OUT,
                }}
              >
                <span className="text-[18px] max-[480px]:text-base font-semibold rtl:font-jakarta rtl:font-bold text-brand-blue min-w-6">
                  {item.num}
                </span>
                <span className="text-[18px] rtl:text-[1.3rem] rtl:leading-[1.9] max-[480px]:text-base rtl:max-[480px]:text-[1.1rem] font-semibold rtl:font-medium text-navy">
                  {item.text}
                </span>
              </motion.div>
            ))}
          </div>

          <Parallax
            offset={18}
            className="relative flex items-start justify-end max-[960px]:justify-center max-[768px]:hidden min-w-0"
          >
            <div className="rounded-2xl object-contain h-[clamp(320px,38vw,520px)] max-[960px]:h-[clamp(300px,55vw,460px)] max-[720px]:h-[clamp(320px,95vw,440px)] max-[720px]:max-h-[440px] aspect-[272/578] w-auto max-w-full relative z-[2] border border-[#e2e8f0] bg-white shadow-[0_18px_38px_-14px_rgba(11,44,85,0.16)] overflow-hidden shrink-0">
              {SCREEN_PAIRS.map((pair, idx) => {
                const isActive = idx === activeIndex;
                const isPrev =
                  idx ===
                  (activeIndex - 1 + SCREEN_PAIRS.length) % SCREEN_PAIRS.length;

                return (
                  <motion.img
                    key={pair.front.key}
                    src={pair.front.src}
                    alt={t.activities.screenAlts[pair.front.altKey]}
                    aria-hidden={!isActive}
                    className="absolute inset-0 w-full h-full object-contain block pointer-events-none"
                    initial={false}
                    animate={
                      isActive
                        ? { opacity: 1, x: 0, rotate: 0, scale: 1 }
                        : isPrev
                        ? {
                            opacity: 0,
                            x: shouldReduceMotion ? 0 : -28 * dir,
                            rotate: 0,
                            scale: shouldReduceMotion ? 1 : 0.96,
                          }
                        : {
                            opacity: 0,
                            x: shouldReduceMotion ? 0 : 40 * dir,
                            rotate: shouldReduceMotion ? 0 : 10 * dir,
                            scale: shouldReduceMotion ? 1 : 0.96,
                          }
                    }
                    transition={{
                      duration: isActive || isPrev ? (shouldReduceMotion ? 0.3 : 0.85) : 0,
                      ease: EASE_OUT,
                    }}
                    style={{ zIndex: isActive ? 2 : isPrev ? 1 : 0 }}
                  />
                );
              })}
            </div>
            <div className="object-contain h-[clamp(320px,38vw,520px)] max-[960px]:h-[clamp(300px,55vw,460px)] max-[720px]:hidden aspect-[396/605] w-auto max-w-full ms-[clamp(-144px,-11vw,-72px)] rtl:-scale-x-100 relative z-[1] bg-transparent border-0 rounded-none shadow-none shrink-0">
              {SCREEN_PAIRS.map((pair, idx) => {
                const isActive = idx === activeIndex;
                const isPrev =
                  idx ===
                  (activeIndex - 1 + SCREEN_PAIRS.length) % SCREEN_PAIRS.length;

                return (
                  <motion.img
                    key={pair.back.key}
                    src={pair.back.src}
                    alt={t.activities.screenAlts[pair.back.altKey]}
                    aria-hidden={!isActive}
                    className="absolute inset-0 w-full h-full object-contain block pointer-events-none"
                    initial={false}
                    animate={
                      isActive
                        ? { opacity: 1, x: 0, scale: 1 }
                        : isPrev
                        ? {
                            opacity: 0,
                            x: shouldReduceMotion ? 0 : 24,
                            scale: shouldReduceMotion ? 1 : 0.96,
                          }
                        : {
                            opacity: 0,
                            x: shouldReduceMotion ? 0 : -36,
                            scale: shouldReduceMotion ? 1 : 0.96,
                          }
                    }
                    transition={{
                      duration: isActive || isPrev ? (shouldReduceMotion ? 0.3 : 0.85) : 0,
                      ease: EASE_OUT,
                    }}
                    style={{ zIndex: isActive ? 2 : isPrev ? 1 : 0 }}
                  />
                );
              })}
            </div>
          </Parallax>

          {/* Mobile (<768px): two matching phone cards fanned at -7deg / +7deg. */}
          <div
            className="hidden max-[768px]:block relative w-full mx-auto"
            style={{ height: 'calc(min(190px, 40vw) * 2.125 * 1.1)' }}
          >
            {MOBILE_CARDS.map((card) => (
              <div
                key={card.key}
                className="absolute top-1/2 left-1/2 rounded-2xl border border-[#e2e8f0] bg-white shadow-[0_22px_40px_-16px_rgba(11,44,85,0.28)] overflow-hidden"
                style={{
                  width: 'min(190px, 40vw)',
                  aspectRatio: '272 / 578',
                  zIndex: card.side === 'start' ? 2 : 1,
                  transform: `translate(-50%, -50%) translateX(calc(min(190px, 40vw) * ${card.side === 'start' ? -0.36 * dir : 0.36 * dir})) rotate(${(card.side === 'start') === !isRtl ? -7 : 7}deg)`,
                }}
              >
                {SCREEN_PAIRS.map((pair, idx) => {
                  const isActive = idx === activeIndex;
                  const isPrev =
                    idx ===
                    (activeIndex - 1 + SCREEN_PAIRS.length) % SCREEN_PAIRS.length;
                  const screen = SCREEN_PAIRS[(idx + card.shift) % SCREEN_PAIRS.length].front;

                  return (
                    <motion.img
                      key={`${card.key}-${screen.key}`}
                      src={screen.src}
                      alt={t.activities.screenAlts[screen.altKey]}
                      aria-hidden={!isActive}
                      className="absolute inset-0 w-full h-full object-contain block pointer-events-none"
                      initial={false}
                      animate={
                        isActive
                          ? { opacity: 1, x: 0, scale: 1 }
                          : {
                              opacity: 0,
                              x: shouldReduceMotion ? 0 : (isPrev ? -28 : 40) * dir,
                              scale: shouldReduceMotion ? 1 : 0.96,
                            }
                      }
                      transition={{
                        duration: isActive || isPrev ? (shouldReduceMotion ? 0.3 : 0.85) : 0,
                        ease: EASE_OUT,
                      }}
                      style={{ zIndex: isActive ? 2 : isPrev ? 1 : 0 }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}