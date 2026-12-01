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
    <section id="activities" className="section section-white">
      <div className="container">
        <div className="split-grid activities-top">
          <div className="split-media">
            <Parallax offset={20}>
              <AnimatedImage
                src={learningActivitiesImg}
                alt="Two smiling children building a colorful tower of math blocks"
                className="illustration-img"
              />
            </Parallax>
          </div>

          <div className="split-content">
            <motion.span
              className="eyebrow"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
            >
              INTERACTIVE LEARNING ACTIVITIES
            </motion.span>
            <AnimatedLines
              as="h2"
              className="section-heading"
              lines={['Learning Math Has', 'Never Been This Fun!']}
            />
            <AnimatedText
              as="p"
              className="section-body"
              text="Engaging, hands-on activities designed to make every math moment playful, visual, and memorable for young learners."
              stagger={0.022}
              delay={0.08}
            />
          </div>
        </div>

        <div className="split-grid activities-bottom">
          <div className="features-list">
            {ACTIVITY_FEATURES.map((item, idx) => (
              <motion.div
                key={item.num}
                className="feature-row"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.08,
                  ease: EASE_OUT,
                }}
              >
                <span className="feature-num">{item.num}</span>
                <span className="feature-text">{item.text}</span>
              </motion.div>
            ))}
          </div>

          <Parallax offset={18} className="app-mockup-stage">
            <div className="screen-preview screen-preview--front">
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
                    className="screen-preview-img"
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
            <div className="screen-preview screen-preview--back">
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
                    className="screen-preview-img"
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
