import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logoImg from '../assets/images/logo.png';
import { NAV_LINKS } from '../data/landingData';
import { EASE_OUT, mobileMenu, mobileMenuItem } from '../utils/animations';

const navLinkClass =
  "relative font-rounded text-[16px] font-bold text-navy whitespace-nowrap py-[0.2rem] transition-colors duration-200 hover:text-brand-blue after:content-[''] after:absolute after:left-0 after:-bottom-[2px] after:w-full after:h-[2px] after:rounded-[2px] after:bg-brand-blue after:scale-x-0 after:origin-left after:transition-transform after:duration-[220ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      className="bg-white border-b border-[#eef3f9] sticky top-0 z-50"
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4 flex items-center justify-between h-[4.5rem] gap-6">
        <motion.a
          href="#home"
          className="inline-flex items-center shrink-0"
          aria-label="Pre-K Math Home"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
        >
          <img
            src={logoImg}
            alt="Pre-K Math Logo"
            className="h-10 w-auto object-contain"
          />
        </motion.a>

        <motion.button
          type="button"
          className="hidden max-[720px]:inline-flex bg-transparent border border-border-brand rounded-lg p-[0.4rem] text-navy cursor-pointer"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          whileTap={{ scale: 0.92 }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </motion.button>

        <nav
          className="flex items-center justify-end gap-[clamp(4.25rem,3vw,2.75rem)] max-[720px]:hidden"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="hidden max-[720px]:flex absolute top-[4.5rem] left-0 right-0 z-[60] bg-white flex-col items-start py-5 px-6 max-[480px]:px-4 gap-4 border-b border-border-brand shadow-[0_10px_20px_-10px_rgba(11,44,85,0.15)]"
              aria-label="Mobile navigation"
              variants={mobileMenu}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {NAV_LINKS.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className={navLinkClass}
                  variants={mobileMenuItem}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
