import { motion } from 'framer-motion';
import chooseUsImg from '../../assets/images/choose-us.png';
import starImg from '../../assets/images/star.png';
import { WHY_CHOOSE_ITEMS } from '../../data/landingData';
import { AnimatedImage, AnimatedText, Parallax } from '../ScrollReveal';
import {
  EASE_OUT,
  VIEWPORT_CONFIG,
  fadeInUp,
} from '../../utils/animations';

export default function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="section section-ice">
      <div className="container split-grid why-grid">
        <div className="why-left">
          <motion.span
            className="eyebrow"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            WHY PARENTS CHOOSE PRE-K MATH
          </motion.span>
          <AnimatedText
            as="h2"
            className="section-heading"
            text="Growing Mathematical Confidence from the Very Beginning"
            stagger={0.038}
          />
          <Parallax offset={18} className="why-illustration">
            <AnimatedImage
              src={chooseUsImg}
              alt="Children learning numbers with blocks and an abacus"
              className="illustration-img"
            />
          </Parallax>
        </div>

        <div className="why-list">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.div
              key={item}
              className="why-row"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.85,
                delay: idx * 0.08,
                ease: EASE_OUT,
              }}
            >
              <motion.span
                className="why-badge"
                aria-hidden="true"
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.08 + 0.1,
                  ease: EASE_OUT,
                }}
              >
                <img src={starImg} alt="" className="why-star-img" />
              </motion.span>
              <span className="why-text">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
