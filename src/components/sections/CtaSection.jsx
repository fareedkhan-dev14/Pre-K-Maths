import { motion } from 'framer-motion';
import StoreBadges from '../StoreBadges';
import { useApp } from '../../context/AppContext';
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
  const { selectedLang, isRtl, t } = useApp();

  return (
    <section className="py-[5.5rem] max-[720px]:py-14 rtl:min-[961px]:pt-[5rem] rtl:min-[961px]:pb-[5rem] bg-white">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4 grid grid-cols-2 max-[960px]:grid-cols-1 items-center gap-14 max-[960px]:gap-10">
        <div className="min-w-0">
          <div className="mb-5 rtl:mb-[3.1rem]">
            <AnimatedImage
              src={logoImg}
              alt={t.nav.logoAlt}
              className="h-12 w-auto object-contain"
            />
          </div>
          <AnimatedLines
            key={selectedLang}
            as="h2"
            className="text-[clamp(1.85rem,4.3vw,3.3rem)] rtl:text-[clamp(2rem,3.6vw,2.875rem)] font-semibold rtl:font-bold leading-[1.12] rtl:leading-[2] tracking-[-0.015em] text-navy mb-4 rtl:mb-8"
            stagger={0.08}
            lines={
              isRtl
                ? [
                    t.cta.line1,
                    <span key="accent-line">
                      {t.cta.line2}{' '}
                      <span className="text-brand-blue">{t.cta.line3Accent}</span>
                    </span>,
                    t.cta.line4,
                  ]
                : [
                    t.cta.line1,
                    t.cta.line2,
                    <span key="accent" className="text-brand-blue">{t.cta.line3Accent}</span>,
                    t.cta.line4,
                  ]
            }
          />
          <AnimatedText
            as="p"
            className="font-helvetica font-normal text-text-muted text-base rtl:text-[1.125rem] rtl:leading-[2.25] max-w-[460px] max-[960px]:max-w-full mb-7 rtl:mb-10"
            text={t.cta.description}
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

        <div className="min-w-0">
          <Parallax offset={20}>
            <AnimatedImage
              src={threeKidsImg}
              alt={t.cta.imageAlt}
              className="w-full max-w-[380px] max-[960px]:max-w-[340px] max-[480px]:max-w-[280px] aspect-square mx-0 ms-auto max-[960px]:mx-auto rounded-3xl object-contain"
            />
          </Parallax>
        </div>
      </div>
    </section>
  );
}