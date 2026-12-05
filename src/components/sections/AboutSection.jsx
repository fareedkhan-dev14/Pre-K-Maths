import { motion } from 'framer-motion';
import aboutImg1 from '../../assets/images/about-img1.png';
import { useApp } from '../../context/AppContext';
import { AnimatedImage, AnimatedText, Parallax } from '../ScrollReveal';
import { VIEWPORT_CONFIG, fadeInUp } from '../../utils/animations';

export default function AboutSection() {
  const { t } = useApp();

  return (
    <section id="about" className="py-[5.5rem] max-[720px]:py-14 rtl:min-[961px]:py-12 bg-ice">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4 grid grid-cols-2 max-[960px]:grid-cols-1 items-center gap-14 max-[960px]:gap-10">
        <div className="min-w-0 max-[960px]:order-last">
          <Parallax offset={20}>
            <AnimatedImage
              src={aboutImg1}
              alt={t.about.imageAlt}
              className="block h-[clamp(320px,38vw,520px)] max-[960px]:h-[clamp(300px,55vw,460px)] max-[720px]:h-[clamp(280px,90vw,420px)] w-auto max-w-full aspect-[806/1080] mx-0 me-auto max-[960px]:mx-auto rounded-3xl object-contain"
            />
          </Parallax>
        </div>

        <div className="min-w-0 max-w-[460px] max-[960px]:max-w-full w-full ms-auto max-[960px]:ms-0 rtl:min-[961px]:mb-[52px]">
          <motion.span
            className="inline-block font-rounded text-[16px] rtl:text-[20px] rtl:leading-[1.9] font-normal tracking-[0.08em] uppercase text-brand-blue mb-3 rtl:mb-5"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {t.about.eyebrow}
          </motion.span>
          <AnimatedText
            as="h2"
            className="text-[clamp(1.85rem,4.3vw,3.3rem)] rtl:text-[clamp(1.75rem,3.6vw,2.875rem)] font-semibold rtl:font-bold leading-[1.12] rtl:leading-[2.05] rtl:max-w-[26rem] text-navy mb-4 rtl:mb-8 rtl:mt-2.5 tracking-[-0.015em]"
            text={t.about.heading}
            stagger={0.04}
          />
          <AnimatedText
            as="p"
            className="font-helvetica font-normal text-text-muted text-base rtl:text-[1.125rem] rtl:leading-[2.25] max-w-[460px] max-[960px]:max-w-full"
            text={t.about.description}
            stagger={0.022}
            delay={0.08}
          />
        </div>
      </div>
    </section>
  );
}