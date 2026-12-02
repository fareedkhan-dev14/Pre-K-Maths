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
    <section className="py-[5.5rem] max-[720px]:py-14 bg-white">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4 grid grid-cols-2 max-[960px]:grid-cols-1 items-center gap-14 max-[960px]:gap-10">
        <div className="min-w-0">
          <div className="mb-5">
            <AnimatedImage
              src={logoImg}
              alt="Pre-K Math Logo"
              className="h-12 w-auto object-contain"
            />
          </div>
          <AnimatedLines
            as="h2"
            className="text-[clamp(1.85rem,4.3vw,3.3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-navy mb-4"
            stagger={0.08}
            lines={[
              "Let's Make",
              'Every Little',
              <span key="accent" className="text-brand-blue">Math Moment</span>,
              'Count!',
            ]}
          />
          <AnimatedText
            as="p"
            className="font-helvetica font-normal text-text-muted text-base max-w-[460px] max-[960px]:max-w-full mb-7"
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

        <div className="min-w-0">
          <Parallax offset={20}>
            <AnimatedImage
              src={threeKidsImg}
              alt="Three smiling children playing with math blocks and an abacus"
              className="w-full max-w-[380px] max-[960px]:max-w-[340px] max-[480px]:max-w-[280px] aspect-square mx-0 ml-auto max-[960px]:mx-auto rounded-3xl object-contain"
            />
          </Parallax>
        </div>
      </div>
    </section>
  );
}
