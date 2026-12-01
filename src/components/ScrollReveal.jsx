import { useMemo, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { EASE_OUT, VIEWPORT_CONFIG } from '../utils/animations';

/**
 * Animates an explicit array of lines (e.g. heading lines) one after another
 * with smooth upward movement and fade-in.
 */
export function AnimatedLines({
  lines,
  as: Tag = 'h2',
  className = '',
  stagger = 0.16,
  delay = 0,
  immediate = false,
}) {
  return (
    <Tag className={className}>
      {lines.map((line, idx) => (
        <motion.span
          key={idx}
          style={{ display: 'block' }}
          initial={{ opacity: 0, y: 28 }}
          {...(immediate
            ? { animate: { opacity: 1, y: 0 } }
            : {
                whileInView: { opacity: 1, y: 0 },
                viewport: VIEWPORT_CONFIG,
              })}
          transition={{
            duration: 1.15,
            delay: delay + idx * stagger,
            ease: EASE_OUT,
          }}
        >
          {line}
        </motion.span>
      ))}
    </Tag>
  );
}

/**
 * Animates wrapping text (headings or paragraphs) progressively word-by-word
 * so lines reveal smoothly across any viewport width without breaking wrapping.
 */
export function AnimatedText({
  text,
  as: Tag = 'p',
  className = '',
  stagger = 0.045,
  delay = 0,
  immediate = false,
}) {
  const words = useMemo(() => text.split(' '), [text]);

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          style={{ display: 'inline-block' }}
          initial={{ opacity: 0, y: 22 }}
          {...(immediate
            ? { animate: { opacity: 1, y: 0 } }
            : {
                whileInView: { opacity: 1, y: 0 },
                viewport: VIEWPORT_CONFIG,
              })}
          transition={{
            duration: 1.05,
            delay: delay + idx * stagger,
            ease: EASE_OUT,
          }}
        >
          {word}
          {idx < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}

/**
 * Animates an individual image with fade-in, upward motion, and subtle scale
 * as it enters/exits the viewport.
 */
export function AnimatedImage({
  src,
  alt,
  className = '',
  immediate = false,
  delay = 0,
}) {
  return (
    <motion.img
      src={src}
      alt={alt}
      className={className}
      initial={{ opacity: 0, y: 26, scale: 0.95 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0, scale: 1 } }
        : {
            whileInView: { opacity: 1, y: 0, scale: 1 },
            viewport: VIEWPORT_CONFIG,
          })}
      transition={{ duration: 1.05, delay, ease: EASE_OUT }}
    />
  );
}

/**
 * Continuous scroll-linked vertical parallax wrapper.
 * Automatically disables offset when the user prefers reduced motion.
 */
export function Parallax({
  children,
  offset = 24,
  className = '',
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [offset, -offset]
  );

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
