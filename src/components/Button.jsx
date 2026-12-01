import { motion } from 'framer-motion';
import { EASE_OUT } from '../utils/animations';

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
      className={`btn btn-${variant} ${className}`.trim()}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.16, ease: EASE_OUT }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
