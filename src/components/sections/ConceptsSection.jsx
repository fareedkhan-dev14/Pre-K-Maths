import { motion } from 'framer-motion';
import ConceptIcon from '../ConceptIcons';
import { AnimatedLines } from '../ScrollReveal';
import { CONCEPTS } from '../../data/landingData';
import {
  EASE_OUT,
  VIEWPORT_CONFIG,
  fadeInUp,
} from '../../utils/animations';

export default function ConceptsSection() {
  return (
    <section className="section section-ice">
      <div className="container">
        <div className="section-header-center">
          <motion.span
            className="eyebrow"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            WHAT WILL YOUR CHILD LEARN?
          </motion.span>
          <AnimatedLines
            as="h2"
            className="section-heading"
            lines={[
              'Building strong foundations,',
              'one concept at a time',
            ]}
          />
        </div>

        <div className="concepts-grid">
          {CONCEPTS.map((concept, idx) => (
            <motion.article
              key={concept.id}
              className="concept-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.85,
                delay: (idx % 3) * 0.1,
                ease: EASE_OUT,
              }}
              whileHover={{ y: -2 }}
            >
              <div className="concept-card-top">
                <span className="concept-num">{concept.id}</span>
                <div className="concept-visual">
                  <ConceptIcon iconKey={concept.iconKey} />
                </div>
              </div>
              <motion.h3
                className="concept-title"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.85,
                  delay: (idx % 3) * 0.1 + 0.12,
                  ease: EASE_OUT,
                }}
              >
                {concept.title}
              </motion.h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
