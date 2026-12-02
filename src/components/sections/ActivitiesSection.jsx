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
import { ACTIVITY_FEATURES } from '../../data/landingData';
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
      alt: 'Pre-K Math activities list screen',
      key: 'screen-1-front',
    },
    back: {
      src: screen2Img,
      alt: 'Pre-K Math interactive quiz screen',
      key: 'screen-2-back',
    },
  },
  {
    front: {
      src: screen2StraightImg,
      alt: 'Pre-K Math interactive quiz screen',
      key: 'screen-2-front',
    },
    back: {
      src: screen3TiltedImg,
      alt: 'Pre-K Math shapes quiz screen',
      key: 'screen-3-back',
    },
  },
  {
    front: {
      src: screen3Img,
      alt: 'Pre-K Math shapes quiz screen',
      key: 'screen-3-front',
    },
    back: {
      src: screen4TiltedImg,
      alt: 'Pre-K Math answer hints screen',
      key: 'screen-4-back',
    },
  },
  {
    front: {
      src: screen4Img,
      alt: 'Pre-K Math answer hints screen',
      key: 'screen-4-front',
    },
    back: {
      src: screen1TiltedImg,
      alt: 'Pre-K Math activities list screen',
      key: 'screen-1-back',
    },
  },
];

export default function ActivitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCREEN_PAIRS.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="activities" className="py-[5.5rem] max-[720px]:py-14 bg-white">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4">
        <div className="grid grid-cols-2 max-[960px]:grid-cols-1 items-center gap-14 max-[960px]:gap-10 mb-16 max-[720px]:mb-10">
          <div className="min-w-0">
            <Parallax offset={20}>
              <AnimatedImage
                src={learningActivitiesImg}
                alt="Two smiling children building a colorful tower of math blocks"
                className="w-full max-w-[380px] max-[960px]:max-w-[340px] max-[480px]:max-w-[280px] aspect-square mx-0 mr-auto max-[960px]:mx-auto rounded-3xl object-contain"
              />
            </Parallax>
          </div>

          <div className="min-w-0 max-w-[460px] max-[960px]:max-w-full w-full ml-auto max-[960px]:ml-0">
            <motion.span
              className="inline-block font-rounded text-[16px] font-normal tracking-[0.08em] uppercase text-brand-blue mb-3"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
            >
              INTERACTIVE LEARNING ACTIVITIES
            </motion.span>
            <AnimatedLines
              as="h2"
              className="text-[clamp(1.85rem,4.3vw,3.3rem)] font-semibold leading-[1.12] text-navy mb-4 tracking-[-0.015em]"
              lines={['Learning Math Has', 'Never Been This Fun!']}
            />
            <AnimatedText
              as="p"
              className="font-helvetica font-normal text-text-muted text-base max-w-[460px] max-[960px]:max-w-full"
              text="Look, count, match and choose — with friendly feedback after every answer."
              stagger={0.022}
              delay={0.08}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 max-[960px]:grid-cols-1 items-center gap-14 max-[960px]:gap-10">
          <div className="flex flex-col max-w-[340px] max-[960px]:max-w-full w-full font-helvetica">
            {ACTIVITY_FEATURES.map((item, idx) => (
              <motion.div
                key={item.num}
                className="flex items-center gap-5 max-[480px]:gap-[0.9rem] py-[1.1rem] max-[480px]:py-[0.95rem] border-b border-[#e9eff7] transition-[transform,border-color] duration-200 hover:translate-x-1 hover:border-b-[#c7dbf4]"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.08,
                  ease: EASE_OUT,
                }}
              >
                <span className="text-[18px] max-[480px]:text-base font-semibold text-brand-blue min-w-6">
                  {item.num}
                </span>
                <span className="text-[18px] max-[480px]:text-base font-semibold text-navy">
                  {item.text}
                </span>
              </motion.div>
            ))}
          </div>

          <Parallax
            offset={18}
            className="relative flex items-start justify-end max-[960px]:justify-center min-w-0"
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
                    alt={pair.front.alt}
                    aria-hidden={!isActive}
                    className="absolute inset-0 w-full h-full object-contain block pointer-events-none"
                    initial={false}
                    animate={
                      isActive
                        ? { opacity: 1, x: 0, rotate: 0, scale: 1 }
                        : isPrev
                          ? {
                              opacity: 0,
                              x: shouldReduceMotion ? 0 : -28,
                              rotate: 0,
                              scale: shouldReduceMotion ? 1 : 0.96,
                            }
                          : {
                              opacity: 0,
                              x: shouldReduceMotion ? 0 : 40,
                              rotate: shouldReduceMotion ? 0 : 10,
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
            <div className="object-contain h-[clamp(320px,38vw,520px)] max-[960px]:h-[clamp(300px,55vw,460px)] max-[720px]:hidden aspect-[396/605] w-auto max-w-full ml-[clamp(-144px,-11vw,-72px)] relative z-[1] bg-transparent border-0 rounded-none shadow-none shrink-0">
              {SCREEN_PAIRS.map((pair, idx) => {
                const isActive = idx === activeIndex;
                const isPrev =
                  idx ===
                  (activeIndex - 1 + SCREEN_PAIRS.length) % SCREEN_PAIRS.length;

                return (
                  <motion.img
                    key={pair.back.key}
                    src={pair.back.src}
                    alt={pair.back.alt}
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
        </div>
      </div>
    </section>
  );
}
