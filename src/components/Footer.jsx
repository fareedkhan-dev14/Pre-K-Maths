import { motion } from 'framer-motion';
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Youtube } from 'lucide-react';
import logoImg from '../assets/images/logo.png';
import { useApp } from '../context/AppContext';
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
  'inline-block transition-[color,transform] duration-[180ms] hover:text-white hover:translate-x-[3px] rtl:hover:-translate-x-[3px]';

export default function Footer() {
  const year = new Date().getFullYear();
  const { t, isRtl } = useApp();

  // Footer contact details: tel/WhatsApp links use the digits only.
  const digits = (n) => n.replace(/\D/g, '');
  const contactItems = [
    { key: 'email', Icon: Mail, label: t.footer.inquiriesLabel, value: t.footer.email, href: `mailto:${t.footer.email}` },
    { key: 'mobile', Icon: Phone, label: t.footer.mobileLabel, value: t.footer.phone, href: `tel:+${digits(t.footer.phone)}` },
    { key: 'whatsapp', Icon: MessageCircle, label: t.footer.whatsappLabel, value: t.footer.whatsapp, href: `https://wa.me/${digits(t.footer.whatsapp)}`, external: true },
    { key: 'address', Icon: MapPin, label: t.footer.addressLabel, value: t.footer.address },
  ];

  return (
    <footer className="bg-navy text-[#cbd5e1] font-helvetica pt-16 pb-8">
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4">
        <motion.div
          className="grid grid-cols-[1.65fr_0.9fr_0.9fr_1.25fr] rtl:grid-cols-[2.05fr_0.67fr_0.91fr_1.42fr] max-[960px]:grid-cols-2 rtl:max-[960px]:grid-cols-2 rtl:max-[720px]:grid-cols-1 max-[720px]:grid-cols-1 gap-10 max-[720px]:gap-8 rtl:max-[720px]:gap-10 pb-11 border-b border-white/16"
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <motion.div variants={staggerItem}>
            {isRtl ? (
              <div className="flex items-center gap-3">
                <AnimatedImage
                  src="/favicon.png"
                  alt={t.nav.logoAlt}
                  className="h-10 w-10 object-contain"
                />
                <span className="text-[1.05rem] leading-normal font-medium text-white" dir="ltr">
                  {t.footer.brandName}
                </span>
              </div>
            ) : (
              <AnimatedImage
                src={logoImg}
                alt={t.nav.logoAlt}
                className="h-10 w-auto object-contain"
              />
            )}
            <AnimatedText
              as="p"
              className="mt-4 rtl:mt-4 text-[0.8125rem] rtl:text-[0.9rem] font-normal leading-[1.55] rtl:leading-[2.15] text-[#cbd5e1] rtl:text-[#e2e8f0] max-w-[285px] rtl:max-w-[330px]"
              text={t.footer.description}
              stagger={0.018}
            />
            <div className="mt-[1.35rem] rtl:mt-6">
              <span className="block text-[0.9rem] rtl:text-[1.25rem] rtl:leading-[2] font-bold text-white mb-[0.65rem] rtl:mb-2">
                {t.footer.followUs}
              </span>
              <div className="flex gap-2.5">
                <motion.a
                  href="https://www.facebook.com/VirtualStemSchool"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className={socialCircleClass}
                  {...socialMotion}
                >
                  <Facebook size={14} absoluteStrokeWidth strokeWidth={2} />
                </motion.a>
                <motion.a
                  href="https://www.youtube.com/@sundarstem1600"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className={socialCircleClass}
                  {...socialMotion}
                >
                  <Youtube size={14} absoluteStrokeWidth strokeWidth={2} />
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/sundarstem/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className={socialCircleClass}
                  {...socialMotion}
                >
                  <Instagram size={14} absoluteStrokeWidth strokeWidth={2} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.div variants={staggerItem}>
            <motion.h3
              className="text-[0.95rem] rtl:text-[1.25rem] rtl:leading-[2] font-bold text-white mb-4 rtl:mb-4"
              variants={fadeInUp}
            >
              {t.footer.exploreTitle}
            </motion.h3>
            <ul className="list-none flex flex-col gap-[0.7rem] rtl:gap-2.5 text-[0.8125rem] rtl:text-[0.95rem] rtl:leading-[2] font-normal text-[#e2e8f0]">
              {t.footer.exploreLinks.map((link) => (
                <li key={link.href}>
                  <a href={`/${link.href}`} className={footerLinkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={staggerItem}>
            <motion.h3
              className="text-[0.95rem] rtl:text-[1.25rem] rtl:leading-[2] font-bold text-white mb-4 rtl:mb-4"
              variants={fadeInUp}
            >
              {t.footer.infoTitle}
            </motion.h3>
            <ul className="list-none flex flex-col gap-[0.7rem] rtl:gap-2.5 text-[0.8125rem] rtl:text-[0.95rem] rtl:leading-[2] font-normal text-[#e2e8f0]">
              {t.footer.infoLinks.map((link) => (
                <li key={link.href}>
                  <a href={`/${link.href}`} className={footerLinkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={staggerItem}>
            <motion.h3
              className="text-[0.95rem] rtl:text-[1.25rem] rtl:leading-[2] font-bold text-white mb-4 rtl:mb-4"
              variants={fadeInUp}
            >
              {t.footer.supportTitle}
            </motion.h3>
            <ul className="list-none flex flex-col gap-4 rtl:gap-5 text-[0.8125rem] font-normal text-[#e2e8f0]">
              {contactItems.map(({ key, Icon, label, value, href, external }) => (
                <li key={key} className="flex items-start gap-[0.65rem] rtl:gap-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 mt-0.5 rtl:mt-2 rounded-full bg-white text-navy shrink-0">
                    <Icon size={12} absoluteStrokeWidth strokeWidth={2} />
                  </span>
                  <span className="flex flex-col gap-0.5 rtl:gap-1 min-w-0">
                    <span className="font-semibold text-white rtl:text-[0.95rem] rtl:leading-[2]">{label}</span>
                    {href ? (
                      <a
                        href={href}
                        dir="ltr"
                        className="rtl:text-end rtl:font-[Arial,Helvetica,sans-serif] leading-normal rtl:leading-[1.7] break-words transition-colors duration-150 hover:text-white hover:underline underline-offset-2"
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {value}
                      </a>
                    ) : (
                      <span dir="auto" className="rtl:text-end rtl:font-[Arial,Helvetica,sans-serif] leading-normal rtl:leading-[1.7]">
                        {value}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          className="flex items-center justify-between flex-wrap gap-4 rtl:gap-x-4 rtl:gap-y-2 pt-6 rtl:pt-7 text-[0.78rem] rtl:text-[0.9rem] rtl:leading-[2] font-normal text-[#94a3b8]"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <p>{t.footer.copyright(year)}</p>
          <p>{t.footer.tagline}</p>
        </motion.div>
      </div>
    </footer>
  );
}