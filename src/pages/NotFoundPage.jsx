import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { AnimatedLines, AnimatedText } from '../components/ScrollReveal';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EASE_OUT, fadeInUp } from '../utils/animations';

export default function NotFoundPage() {
  const { t } = useApp();
  useDocumentTitle(t.notFound.pageTitle);

  return (
    <section className="bg-hero-bg py-24 px-6 text-center">
      <AnimatedLines
        as="h1"
        className="text-[clamp(1.95rem,4.3vw,3.3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-navy mb-4"
        immediate
        lines={[t.notFound.heading]}
      />
      <AnimatedText
        as="p"
        className="font-helvetica font-normal text-text-muted text-[1.05rem] mb-8"
        immediate
        text={t.notFound.description}
        delay={0.12}
      />
      <motion.div
        className="flex justify-center"
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.22, duration: 0.45, ease: EASE_OUT }}
      >
        <Link to="/">
          <Button>{t.notFound.button}</Button>
        </Link>
      </motion.div>
    </section>
  );
}