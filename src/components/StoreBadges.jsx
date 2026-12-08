import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { EASE_OUT } from '../utils/animations';

const GOOGLE_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.ilm.kids&pcampaignid=web_share';
const APP_STORE_URL = 'https://apps.apple.com/us/app/pre-k-math-learning/id6759647141';

const badgeMotion = {
  whileHover: { y: -2, scale: 1.02 },
  whileTap: { scale: 0.97 },
  transition: { duration: 0.18, ease: EASE_OUT },
};

const badgeClass =
  'inline-flex items-center gap-[0.55rem] rtl:gap-[0.7rem] bg-black text-white py-[0.45rem] px-[0.9rem] rtl:py-[0.55rem] rtl:px-[1.05rem] rtl:min-w-[166px] rtl:min-h-[54px] rounded-[0.42rem] rtl:rounded-[0.5rem] max-[480px]:w-[220px] max-[480px]:min-h-[50px] max-[480px]:justify-center font-jakarta transition-[transform,background-color] duration-150 hover:bg-[#1a1a1a] hover:-translate-y-px';

export default function StoreBadges() {
  const { t } = useApp();

  return (
    <div className="flex flex-wrap gap-[0.85rem] rtl:gap-[1.1rem] rtl:flex-row-reverse rtl:justify-end max-[480px]:flex-col max-[480px]:items-center max-[480px]:gap-3 rtl:max-[480px]:flex-col rtl:max-[480px]:gap-3">
      <motion.a
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={badgeClass}
        dir="ltr"
        aria-label={t.storeBadges.googlePlayAria}
        {...badgeMotion}
      >
        <svg className="rtl:w-[26px] rtl:h-[26px]" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3.6 2.3C3.2 2.7 3 3.3 3 4.1v15.8c0 .8.2 1.4.6 1.8l.1.1 8.8-8.8v-.2L3.7 2.2l-.1.1z" fill="#32BBFF" />
          <path d="M15.4 15.8l-2.9-2.9v-.2l2.9-2.9.1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 2-.1-.2z" fill="#FFCE00" />
          <path d="M15.5 15.7L12.5 12.7 3.6 21.6c.3.3.9.4 1.5 0l10.4-5.9z" fill="#FF4B4B" />
          <path d="M15.5 8.3L5.1 2.4c-.6-.4-1.2-.3-1.5 0l8.9 8.9 3-3z" fill="#00F076" />
        </svg>
        <span className="flex flex-col leading-[1.12] rtl:leading-[1.2] text-start">
          <small className="text-[0.56rem] rtl:text-[0.68rem] font-normal tracking-[0.02em] opacity-[0.92]">
            {t.storeBadges.googlePlaySmall}
          </small>
          <strong className="text-[0.92rem] rtl:text-[1.15rem] font-medium rtl:font-semibold tracking-[-0.01em]" dir="ltr">
            {t.storeBadges.googlePlayStrong}
          </strong>
        </span>
      </motion.a>

      <motion.a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={badgeClass}
        dir="ltr"
        aria-label={t.storeBadges.appStoreAria}
        {...badgeMotion}
      >
        <svg className="rtl:w-[26px] rtl:h-[26px]" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94.99-3.07-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.96 1.07.08 2.17-.54 2.84-1.34z" />
        </svg>
        <span className="flex flex-col leading-[1.12] rtl:leading-[1.2] text-start">
          <small className="text-[0.56rem] rtl:text-[0.68rem] font-normal tracking-[0.02em] opacity-[0.92]">
            {t.storeBadges.appStoreSmall}
          </small>
          <strong className="text-[0.92rem] rtl:text-[1.15rem] font-medium rtl:font-semibold tracking-[-0.01em]" dir="ltr">
            {t.storeBadges.appStoreStrong}
          </strong>
        </span>
      </motion.a>
    </div>
  );
}