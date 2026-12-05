import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ChevronDown, Check } from 'lucide-react';
import logoImg from '../assets/images/logo.png';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../data/translations';
import { EASE_OUT, dropdownMenu, mobileMenu, mobileMenuItem } from '../utils/animations';

const navLinkClass =
  "relative font-rounded text-[16px] rtl:text-[18px] rtl:leading-[1.9] font-bold text-navy whitespace-nowrap py-[0.2rem] transition-colors duration-200 hover:text-brand-blue after:content-[''] after:absolute after:start-0 after:-bottom-[2px] after:w-full after:h-[2px] after:rounded-[2px] after:bg-brand-blue after:scale-x-0 after:origin-left rtl:after:origin-right after:transition-transform after:duration-[220ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { t, selectedLang, setSelectedLang, isRtl } = useApp();
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const currentLangObj = LANGUAGES.find((l) => l.id === selectedLang) || LANGUAGES[0];

  return (
    <motion.header
      className="bg-white border-b border-[#eef3f9] sticky top-0 z-50"
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      <div className="w-full max-w-[1120px] mx-auto px-6 max-[480px]:px-4 flex items-center justify-between h-[4.5rem] rtl:h-[5.4rem] gap-6">
        <motion.a
          href="/#home"
          className="inline-flex items-center shrink-0"
          aria-label={t.nav.logoAria}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
        >
          <img
            src={logoImg}
            alt={t.nav.logoAlt}
            className="h-10 w-auto object-contain"
          />
        </motion.a>

        <div className="flex items-center gap-4">
          {/* <div className="relative rtl:hidden" ref={dropdownRef}>
            <motion.button
              type="button"
              className="inline-flex items-center gap-[0.4rem] py-[0.35rem] px-[0.8rem] rounded-full border border-border-brand bg-white text-navy text-[0.8rem] font-buckin font-semibold cursor-pointer transition-colors duration-150 hover:border-brand-blue"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label={t.hero.selectLangAria}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
            >
              <span>{currentLangObj.nativeLabel}</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-150 ${langOpen ? 'rotate-180' : ''}`}
              />
            </motion.button>

            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  className="absolute top-[calc(100%+0.4rem)] end-0 min-w-[160px] list-none font-buckin bg-white border border-border-brand rounded-xl p-[0.35rem] shadow-[0_12px_24px_-8px_rgba(0,49,94,0.15)] z-20"
                  role="listbox"
                  aria-label={t.hero.selectLangAria}
                  variants={dropdownMenu}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  {LANGUAGES.map((lang) => (
                    <li key={lang.id}>
                      <button
                        type="button"
                        className={`flex items-center justify-between w-full py-[0.45rem] px-[0.65rem] border-0 rounded-lg bg-transparent text-[0.82rem] cursor-pointer text-start hover:bg-hero-bg ${
                          selectedLang === lang.id
                            ? 'text-brand-blue font-semibold bg-[#eff6ff]'
                            : 'text-navy font-medium'
                        }`}
                        onClick={() => {
                          setSelectedLang(lang.id);
                          setLangOpen(false);
                        }}
                      >
                        <span>
                          {lang.id === 'Urdu' ? 'اردو (Urdu)' : lang.label}
                        </span>
                        {selectedLang === lang.id && <Check size={14} />}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div> */}

          <motion.button
            type="button"
            className="hidden max-[1023px]:inline-flex bg-transparent border border-border-brand rounded-lg p-[0.4rem] text-navy cursor-pointer"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={t.nav.toggleAria}
            aria-expanded={menuOpen}
            whileTap={{ scale: 0.92 }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </div>

        <nav
          className="flex items-center justify-end gap-[clamp(4.25rem,3vw,2.75rem)] max-[1023px]:hidden"
          aria-label={t.nav.mainAria}
        >
          {t.nav.links.map((link) => (
            <a key={link.href} href={`/${link.href}`} className={navLinkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="hidden max-[1023px]:flex absolute top-[4.5rem] rtl:top-[5.4rem] left-0 right-0 z-[60] bg-white flex-col items-start py-5 px-6 max-[480px]:px-4 gap-4 border-b border-border-brand shadow-[0_10px_20px_-10px_rgba(11,44,85,0.15)]"
              aria-label={t.nav.mobileAria}
              variants={mobileMenu}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {t.nav.links.map((link) => (
                <motion.a
                  key={link.href}
                  href={`/${link.href}`}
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