import { motion } from 'framer-motion';
import ConceptIcon from '../ConceptIcons';
import { useApp } from '../../context/AppContext';
import { AnimatedLines } from '../ScrollReveal';
import {
  EASE_OUT,
  VIEWPORT_CONFIG,
  fadeInUp,
} from '../../utils/animations';

export default function ConceptsSection() {
  const { selectedLang, isRtl, t } = useApp();

  return (
    <section className="py-[5.5rem] max-[720px]:py-14 rtl:min-[961px]:pt-12 bg-ice">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4">
        <div className="text-center mb-12 rtl:min-[961px]:mb-[5.8rem]">
          <motion.span
            className="inline-block font-rounded text-[16px] rtl:text-[20px] rtl:leading-[1.9] font-normal tracking-[0.08em] uppercase text-brand-blue mb-3 rtl:mb-5"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {t.concepts.eyebrow}
          </motion.span>
          <AnimatedLines
            key={selectedLang}
            as="h2"
            className="text-[clamp(1.85rem,4.3vw,3.3rem)] rtl:text-[clamp(1.75rem,3.6vw,2.875rem)] font-semibold rtl:font-bold leading-[1.12] rtl:leading-[2.05] text-navy mb-4 rtl:mb-8 tracking-[-0.015em]"
            lines={isRtl ? [t.concepts.headingLines.join(' ')] : t.concepts.headingLines}
          />
        </div>

        <div className="grid grid-cols-3 max-[960px]:grid-cols-2 max-[720px]:grid-cols-1 font-rounded bg-white rounded-[1.25rem] overflow-hidden border border-border-brand shadow-[0_10px_28px_-12px_rgba(11,44,85,0.08)]">
          {t.concepts.items.map((concept, idx) => (
            <motion.article
              key={concept.id}
              className="flex flex-col justify-between rtl:grid rtl:grid-cols-[minmax(0,1fr)_auto] rtl:grid-rows-[auto_1fr] rtl:gap-x-3 p-6 rtl:pt-5 max-[720px]:p-5 max-[480px]:p-4 min-h-[180px] rtl:min-h-[162px] max-[960px]:min-h-[168px] rtl:max-[960px]:min-h-[150px] max-[720px]:min-h-0 rtl:max-[720px]:min-h-[130px] border-e border-b border-border-brand [&:nth-child(3n)]:border-e-0 max-[960px]:[&:nth-child(3n)]:border-e max-[960px]:[&:nth-child(2n)]:border-e-0 max-[720px]:!border-e-0 [&:nth-last-child(-n+3)]:border-b-0 max-[960px]:[&:nth-last-child(-n+3)]:border-b max-[960px]:last:border-b-0 transition-[background-color,box-shadow] duration-200 hover:bg-[#f8fbff] hover:shadow-[inset_0_0_0_1px_rgba(3,121,232,0.12)]"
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
              <div className="flex items-start justify-between gap-4 mb-4 rtl:contents">
                <span className="text-[16px] font-bold rtl:font-jakarta rtl:font-medium rtl:leading-normal text-brand-blue rtl:col-start-1 rtl:row-start-1">
                  {concept.id}
                </span>
                <div className="flex items-center justify-end rtl:items-start rtl:col-start-2 rtl:row-start-1 rtl:row-span-2 w-[172px] h-[104px] rtl:w-[150px] rtl:h-[100px] max-[1080px]:w-[150px] max-[1080px]:h-[90px] max-[960px]:w-[152px] max-[960px]:h-[92px] max-[720px]:w-[128px] max-[720px]:h-[78px] max-[480px]:w-[104px] max-[480px]:h-[64px]">
                  <ConceptIcon iconKey={concept.iconKey} alt={concept.title} />
                </div>
              </div>
              <motion.h3
                className="text-[21px] rtl:text-[1.15rem] rtl:leading-[1.8] max-[720px]:text-[1.15rem] font-bold rtl:font-semibold text-navy rtl:col-start-1 rtl:row-start-2 rtl:self-end"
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