import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logoImg from '../assets/images/logo.png';
import { NAV_LINKS } from '../data/landingData';
import { EASE_OUT, mobileMenu, mobileMenuItem } from '../utils/animations';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      className="navbar"
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      <div className="container navbar-inner">
        <motion.a
          href="#home"
          className="navbar-brand-link"
          aria-label="Pre-K Math Home"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
        >
          <img src={logoImg} alt="Pre-K Math Logo" className="navbar-logo-img" />
        </motion.a>

        <motion.button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          whileTap={{ scale: 0.92 }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </motion.button>

        <nav className="navbar-links" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="navbar-links navbar-links--mobile is-open"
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
                  className="nav-link"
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
