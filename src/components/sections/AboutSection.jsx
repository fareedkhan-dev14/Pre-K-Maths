import { motion } from 'framer-motion';
import aboutImg1 from '../../assets/images/about-img1.png';
import { AnimatedImage, AnimatedText, Parallax } from '../ScrollReveal';
import { VIEWPORT_CONFIG, fadeInUp } from '../../utils/animations';

export default function AboutSection() {
  return (
    <section id="about" className="section section-ice">
      <div className="container split-grid">
        <div className="split-media">
          <Parallax offset={20}>
            <AnimatedImage
              src={aboutImg1}
              alt="Happy preschooler surrounded by colorful numbers and math shapes"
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
            INTRODUCING PRE-K MATH
          </motion.span>
          <AnimatedText
            as="h2"
            className="section-heading"
            text="Where Little Minds Discover the World of Math"
            stagger={0.04}
          />
          <AnimatedText
            as="p"
            className="section-body"
            text="A joyful, play-first math adventure that builds early number sense, confidence, and curiosity through interactive games and guided exploration."
            stagger={0.022}
            delay={0.08}
          />
        </div>
      </div>
    </section>
  );
}
