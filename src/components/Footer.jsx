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

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <motion.div
          className="footer-grid"
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <motion.div className="footer-brand-col" variants={staggerItem}>
            <AnimatedImage
              src={logoImg}
              alt="Pre-K Math Logo"
              className="footer-logo-img"
            />
            <AnimatedText
              as="p"
              className="footer-desc"
              text="A 28-week early math journey for preschoolers. A playful, structured start to foundational math for little learners."
              stagger={0.018}
            />
            <div className="footer-social-wrap">
              <span className="footer-social-label">Follow Us</span>
              <div className="footer-socials">
                <motion.a
                  href="#home"
                  aria-label="Facebook"
                  className="social-circle"
                  {...socialMotion}
                >
                  <Facebook size={14} />
                </motion.a>
                <motion.a
                  href="#home"
                  aria-label="YouTube"
                  className="social-circle"
                  {...socialMotion}
                >
                  <Youtube size={14} />
                </motion.a>
                <motion.a
                  href="#home"
                  aria-label="Instagram"
                  className="social-circle"
                  {...socialMotion}
                >
                  <Instagram size={14} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.div variants={staggerItem}>
            <motion.h3 className="footer-heading" variants={fadeInUp}>
              Explore
            </motion.h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#curriculum">Curriculum</a></li>
              <li><a href="#activities">Learning Activities</a></li>
            </ul>
          </motion.div>

          <motion.div variants={staggerItem}>
            <motion.h3 className="footer-heading" variants={fadeInUp}>
              Information
            </motion.h3>
            <ul className="footer-links">
              <li><a href="#why-choose-us">For Parents</a></li>
              <li><a href="#curriculum">Parent Information</a></li>
            </ul>
          </motion.div>

          <motion.div variants={staggerItem}>
            <motion.h3 className="footer-heading" variants={fadeInUp}>
              Support
            </motion.h3>
            <ul className="footer-contact">
              <li>
                <span className="contact-icon"><Phone size={12} /></span>
                <span>+92 XXX XXXXXXX</span>
              </li>
              <li>
                <span className="contact-icon"><Mail size={12} /></span>
                <span>support@yourdomain.com</span>
              </li>
              <li>
                <span className="contact-icon"><MapPin size={12} /></span>
                <span>123 westwood, happylives 23 CAS</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          className="footer-bottom"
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
