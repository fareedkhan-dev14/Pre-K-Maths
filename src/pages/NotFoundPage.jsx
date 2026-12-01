import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { AnimatedLines, AnimatedText } from '../components/ScrollReveal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EASE_OUT, fadeInUp } from '../utils/animations';

export default function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <section className="hero">
      <AnimatedLines
        as="h1"
        immediate
        lines={['404 - Page Not Found']}
      />
      <AnimatedText
        as="p"
        immediate
        text="The page you are looking for does not exist."
        delay={0.12}
      />
      <motion.div
        className="hero-actions"
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.22, duration: 0.45, ease: EASE_OUT }}
      >
        <Link to="/">
          <Button>Back to Home</Button>
        </Link>
      </motion.div>
    </section>
  );
}
