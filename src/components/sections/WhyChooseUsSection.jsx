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
    <section id="why-choose-us" className="py-[5.5rem] max-[720px]:py-14 bg-ice">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4">
        <div className="text-center mb-12">
          <motion.span
            className="inline-block font-rounded text-[16px] font-normal tracking-[0.08em] uppercase text-brand-blue mb-3"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            WHY PARENTS CHOOSE PRE-K MATH
          </motion.span>
          <AnimatedText
            as="h2"
            className="text-[clamp(1.85rem,4.3vw,3.3rem)] font-semibold leading-[1.12] text-navy mb-4 tracking-[-0.015em]"
            text="Growing Mathematical Confidence from the Very Beginning"
            stagger={0.038}
          />
        </div>

        <div className="grid grid-cols-2 max-[960px]:grid-cols-1 items-center gap-14 max-[960px]:gap-10">
          <div className="min-w-0">
            <Parallax offset={18}>
              <AnimatedImage
                src={chooseUsImg}
                alt="Children learning numbers with blocks and an abacus"
                className="w-full max-w-[380px] max-[960px]:max-w-[340px] max-[480px]:max-w-[280px] aspect-square mx-0 mr-auto max-[960px]:mx-auto rounded-3xl object-contain"
              />
            </Parallax>
          </div>

          <div className="flex flex-col max-w-[385px] max-[960px]:max-w-full w-full ml-auto max-[960px]:ml-0 font-helvetica">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item}
                className="flex items-center gap-4 py-[1.15rem] border-b border-[#d4e3f4] transition-[transform,border-color] duration-200 hover:translate-x-1 hover:border-b-[#a9c9ef]"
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
                  className="inline-flex items-center justify-center text-gold shrink-0"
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
                  <img
                    src={starImg}
                    alt=""
                    className="w-[22px] h-[22px] object-contain"
                  />
                </motion.span>
                <span className="text-[18px] font-semibold text-navy">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
