import { motion } from 'framer-motion';
import StoreBadges from '../StoreBadges';
import logoImg from '../../assets/images/logo.png';
import threeKidsImg from '../../assets/images/Three-kids.png';
import {
  AnimatedImage,
  AnimatedLines,
  AnimatedText,
  Parallax,
} from '../ScrollReveal';
import { VIEWPORT_CONFIG, fadeInUp } from '../../utils/animations';

export default function CtaSection() {
  return (
    <section className="section section-white cta-section">
      <div className="container split-grid">
        <div className="split-content">
          <div className="cta-logo-wrap">
            <AnimatedImage
              src={logoImg}
              alt="Pre-K Math Logo"
              className="cta-logo-img"
            />
          </div>
          <AnimatedLines
            as="h2"
            className="cta-title"
            stagger={0.08}
            lines={[
              "Let's Make",
              'Every Little',
              <span key="accent" className="text-accent">Math Moment</span>,
              'Count!',
            ]}
          />
          <AnimatedText
            as="p"
            className="section-body"
            text="Be a part of a joyful, stress-free early math journey."
            stagger={0.025}
            delay={0.1}
          />
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <StoreBadges />
          </motion.div>
        </div>

        <div className="split-media">
          <Parallax offset={20}>
            <AnimatedImage
              src={threeKidsImg}
              alt="Three smiling children playing with math blocks and an abacus"
              className="illustration-img"
            />
          </Parallax>
        </div>
      </div>
    </section>
  );
}
