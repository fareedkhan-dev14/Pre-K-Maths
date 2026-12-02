import { motion } from 'framer-motion';
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import logoImg from '../assets/images/logo.png';
import { AnimatedImage, AnimatedText } from './ScrollReveal';
import {
  EASE_OUT,
  VIEWPORT_CONFIG,
  fadeInUp,
  staggerContainer,
  staggerItem,
} from '../utils/animations';

const socialMotion = {
  whileHover: { y: -2, scale: 1.08 },
  whileTap: { scale: 0.94 },
  transition: { duration: 0.18, ease: EASE_OUT },
};

const socialCircleClass =
  'inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-navy transition-transform duration-150 hover:-translate-y-0.5';

const footerLinkClass =
  'inline-block transition-[color,transform] duration-[180ms] hover:text-white hover:translate-x-[3px]';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-[#cbd5e1] font-helvetica pt-16 pb-8">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4">
        <motion.div
          className="grid grid-cols-[1.65fr_0.9fr_0.9fr_1.25fr] max-[960px]:grid-cols-2 max-[720px]:grid-cols-1 gap-10 max-[720px]:gap-8 pb-11 border-b border-white/16"
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <motion.div variants={staggerItem}>
            <AnimatedImage
              src={logoImg}
              alt="Pre-K Math Logo"
              className="h-10 w-auto object-contain"
            />
            <AnimatedText
              as="p"
              className="mt-4 text-[0.8125rem] font-normal leading-[1.55] text-[#cbd5e1] max-w-[285px]"
              text="A 28-week early math journey for preschoolers. A playful, structured start to foundational math for little learners."
              stagger={0.018}
            />
            <div className="mt-[1.35rem]">
              <span className="block text-[0.9rem] font-bold text-white mb-[0.65rem]">
                Follow Us
              </span>
              <div className="flex gap-[0.6rem]">
                <motion.a
                  href="#home"
                  aria-label="Facebook"
                  className={socialCircleClass}
                  {...socialMotion}
                >
                  <Facebook size={14} />
                </motion.a>
                <motion.a
                  href="#home"
                  aria-label="YouTube"
                  className={socialCircleClass}
                  {...socialMotion}
                >
                  <Youtube size={14} />
                </motion.a>
                <motion.a
                  href="#home"
                  aria-label="Instagram"
                  className={socialCircleClass}
                  {...socialMotion}
                >
                  <Instagram size={14} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.div variants={staggerItem}>
            <motion.h3
              className="text-[0.95rem] font-bold text-white mb-4"
              variants={fadeInUp}
            >
              Explore
            </motion.h3>
            <ul className="list-none flex flex-col gap-[0.7rem] text-[0.8125rem] font-normal text-[#e2e8f0]">
              <li><a href="#home" className={footerLinkClass}>Home</a></li>
              <li><a href="#about" className={footerLinkClass}>About</a></li>
              <li><a href="#curriculum" className={footerLinkClass}>Curriculum</a></li>
              <li><a href="#activities" className={footerLinkClass}>Learning Activities</a></li>
            </ul>
          </motion.div>

          <motion.div variants={staggerItem}>
            <motion.h3
              className="text-[0.95rem] font-bold text-white mb-4"
              variants={fadeInUp}
            >
              Information
            </motion.h3>
            <ul className="list-none flex flex-col gap-[0.7rem] text-[0.8125rem] font-normal text-[#e2e8f0]">
              <li><a href="#why-choose-us" className={footerLinkClass}>For Parents</a></li>
              <li><a href="#curriculum" className={footerLinkClass}>Parent Information</a></li>
            </ul>
          </motion.div>

          <motion.div variants={staggerItem}>
            <motion.h3
              className="text-[0.95rem] font-bold text-white mb-4"
              variants={fadeInUp}
            >
              Support
            </motion.h3>
            <ul className="list-none flex flex-col gap-[0.7rem] text-[0.8125rem] font-normal text-[#e2e8f0]">
              <li className="flex items-center gap-[0.65rem]">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white text-navy shrink-0">
                  <Phone size={12} />
                </span>
                <span>+92 XXX XXXXXXX</span>
              </li>
              <li className="flex items-center gap-[0.65rem]">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white text-navy shrink-0">
                  <Mail size={12} />
                </span>
                <span>support@yourdomain.com</span>
              </li>
              <li className="flex items-center gap-[0.65rem]">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white text-navy shrink-0">
                  <MapPin size={12} />
                </span>
                <span>123 westwood, happylives 23 CAS</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          className="flex items-center justify-between flex-wrap gap-4 pt-6 text-[0.78rem] font-normal text-[#94a3b8]"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <p>&copy; {year} Pre-K Math. All rights reserved.</p>
          <p>Made for little learners and big imaginations.</p>
        </motion.div>
      </div>
    </footer>
  );
}
