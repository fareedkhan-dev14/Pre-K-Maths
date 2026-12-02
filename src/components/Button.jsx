import { motion } from 'framer-motion';
import { EASE_OUT } from '../utils/animations';

const VARIANT_CLASSES = {
  primary: 'bg-brand-blue text-white hover:bg-brand-blue-hover',
  secondary: 'bg-ice text-navy hover:bg-[#d7e8fa]',
};

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}) {
  return (
    <motion.button
      type={type}
      className={`inline-flex items-center justify-center px-6 py-3 rounded-full font-rounded font-bold text-sm cursor-pointer transition-colors duration-150 ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`.trim()}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.16, ease: EASE_OUT }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
