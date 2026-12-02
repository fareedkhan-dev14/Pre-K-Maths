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
    <section className="py-[5.5rem] max-[720px]:py-14 bg-ice">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4">
        <div className="text-center mb-12">
          <motion.span
            className="inline-block font-rounded text-[16px] font-normal tracking-[0.08em] uppercase text-brand-blue mb-3"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            WHAT WILL YOUR CHILD LEARN?
          </motion.span>
          <AnimatedLines
            as="h2"
            className="text-[clamp(1.85rem,4.3vw,3.3rem)] font-semibold leading-[1.12] text-navy mb-4 tracking-[-0.015em]"
            lines={[
              'Building strong foundations,',
              'one concept at a time',
            ]}
          />
        </div>

        <div className="grid grid-cols-3 max-[960px]:grid-cols-2 max-[720px]:grid-cols-1 font-rounded bg-white rounded-[1.25rem] overflow-hidden border border-border-brand shadow-[0_10px_28px_-12px_rgba(11,44,85,0.08)]">
          {CONCEPTS.map((concept, idx) => (
            <motion.article
              key={concept.id}
              className="flex flex-col justify-between p-6 max-[720px]:p-5 max-[480px]:p-4 min-h-[180px] max-[960px]:min-h-[168px] max-[720px]:min-h-0 border-r border-b border-border-brand [&:nth-child(3n)]:border-r-0 max-[960px]:[&:nth-child(3n)]:border-r max-[960px]:[&:nth-child(2n)]:border-r-0 max-[720px]:!border-r-0 [&:nth-last-child(-n+3)]:border-b-0 max-[960px]:[&:nth-last-child(-n+3)]:border-b max-[960px]:last:border-b-0 transition-[background-color,box-shadow] duration-200 hover:bg-[#f8fbff] hover:shadow-[inset_0_0_0_1px_rgba(3,121,232,0.12)]"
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
              <div className="flex items-start justify-between gap-4 mb-4">
                <span className="text-[16px] font-bold text-brand-blue">
                  {concept.id}
                </span>
                <div className="flex items-center justify-end w-[172px] h-[104px] max-[1080px]:w-[150px] max-[1080px]:h-[90px] max-[960px]:w-[152px] max-[960px]:h-[92px] max-[720px]:w-[128px] max-[720px]:h-[78px] max-[480px]:w-[104px] max-[480px]:h-[64px]">
                  <ConceptIcon iconKey={concept.iconKey} />
                </div>
              </div>
              <motion.h3
                className="text-[21px] max-[720px]:text-[1.15rem] font-bold text-navy"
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
