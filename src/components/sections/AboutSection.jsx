import { motion } from 'framer-motion';
import aboutImg1 from '../../assets/images/about-img1.png';
import { AnimatedImage, AnimatedText, Parallax } from '../ScrollReveal';
import { VIEWPORT_CONFIG, fadeInUp } from '../../utils/animations';

export default function AboutSection() {
  return (
    <section id="about" className="py-[5.5rem] max-[720px]:py-14 bg-ice">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4 grid grid-cols-2 max-[960px]:grid-cols-1 items-center gap-14 max-[960px]:gap-10">
        <div className="min-w-0">
          <Parallax offset={20}>
            <AnimatedImage
              src={aboutImg1}
              alt="Happy preschooler surrounded by colorful numbers and math shapes"
              className="w-full max-w-[380px] max-[960px]:max-w-[340px] max-[480px]:max-w-[280px] aspect-square mx-0 mr-auto max-[960px]:mx-auto rounded-3xl object-contain"
            />
          </Parallax>
        </div>

        <div className="min-w-0 max-w-[460px] max-[960px]:max-w-full w-full ml-auto max-[960px]:ml-0">
          <motion.span
            className="inline-block font-rounded text-[16px] font-normal tracking-[0.08em] uppercase text-brand-blue mb-3"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            INTRODUCING PRE-K MATH
          </motion.span>
          <AnimatedText
            as="h2"
            className="text-[clamp(1.85rem,4.3vw,3.3rem)] font-semibold leading-[1.12] text-navy mb-4 tracking-[-0.015em]"
            text="Where Little Minds Discover the World of Math"
            stagger={0.04}
          />
          <AnimatedText
            as="p"
            className="font-helvetica font-normal text-text-muted text-base max-w-[460px] max-[960px]:max-w-full"
            text="A joyful, play-first math adventure that builds early number sense, confidence, and curiosity through interactive games and guided exploration."
            stagger={0.022}
            delay={0.08}
          />
        </div>
      </div>
    </section>
  );
}
