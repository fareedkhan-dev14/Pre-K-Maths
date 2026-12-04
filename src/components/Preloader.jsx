import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import logoImg from '../assets/images/logo.png';
import { useApp } from '../context/AppContext';

const MIN_VISIBLE_MS = 400;
const MAX_WAIT_MS = 4000;

export default function Preloader() {
  const { t } = useApp();
  const [isVisible, setIsVisible] = useState(true);
  const overlayRef = useRef(null);
  const logoWrapRef = useRef(null);
  const logoRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const shimmerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const mountTime = performance.now();
    let isDismissing = false;
    let maxWaitTimer = null;
    let minDelayTimer = null;
    const activeLoops = [];
    let progressTween = null;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set([logoWrapRef.current, trackRef.current], { opacity: 1 });
        gsap.set(barRef.current, { scaleX: 1 });
        return;
      }

      const introTl = gsap.timeline();

      introTl
        .fromTo(
          logoWrapRef.current,
          { opacity: 0, scale: 0.9, y: 10 },
          { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: 'power2.out' }
        )
        .fromTo(
          trackRef.current,
          { opacity: 0, scaleX: 0.75 },
          { opacity: 1, scaleX: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.35'
        );

      // Gentle float + organic breathing on the logo
      activeLoops.push(
        gsap.to(logoRef.current, {
          y: -5,
          duration: 2.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.45,
        }),
        gsap.to(logoRef.current, {
          scale: 1.025,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.55,
        }),
        // Subtle travelling sheen across the progress bar
        gsap.fromTo(
          shimmerRef.current,
          { xPercent: -100 },
          {
            xPercent: 220,
            duration: 1.35,
            repeat: -1,
            ease: 'power1.inOut',
            delay: 0.25,
          }
        )
      );

      progressTween = gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 0.85, duration: 1.5, ease: 'power2.out', delay: 0.15 }
      );
    }, overlayRef);

    const dismiss = () => {
      if (isDismissing) return;
      isDismissing = true;

      if (maxWaitTimer) clearTimeout(maxWaitTimer);
      if (minDelayTimer) clearTimeout(minDelayTimer);

      const elapsed = performance.now() - mountTime;
      const waitMore = prefersReducedMotion
        ? 0
        : Math.max(0, MIN_VISIBLE_MS - elapsed);

      minDelayTimer = setTimeout(() => {
        ctx.add(() => {
          if (prefersReducedMotion) {
            gsap.to(overlayRef.current, {
              autoAlpha: 0,
              duration: 0.2,
              onComplete: () => {
                document.body.style.overflow = prevOverflow;
                setIsVisible(false);
              },
            });
            return;
          }

          progressTween?.kill();
          activeLoops.forEach((t) => t?.kill());

          const exitTl = gsap.timeline({
            onComplete: () => {
              document.body.style.overflow = prevOverflow;
              setIsVisible(false);
            },
          });

          exitTl
            .to(barRef.current, {
              scaleX: 1,
              duration: 0.3,
              ease: 'power2.out',
            })
            .to(
              [logoWrapRef.current, trackRef.current],
              {
                opacity: 0,
                y: -8,
                scale: 0.97,
                duration: 0.4,
                ease: 'power2.inOut',
              },
              '+=0.05'
            )
            .to(
              overlayRef.current,
              {
                autoAlpha: 0,
                duration: 0.42,
                ease: 'power2.inOut',
              },
              '-=0.22'
            );
        });
      }, waitMore);
    };

    const waitForAssets = () => {
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      fontsReady.finally(dismiss);
    };

    if (document.readyState === 'complete') {
      waitForAssets();
    } else {
      window.addEventListener('load', waitForAssets, { once: true });
    }

    maxWaitTimer = setTimeout(dismiss, MAX_WAIT_MS);

    return () => {
      window.removeEventListener('load', waitForAssets);
      if (maxWaitTimer) clearTimeout(maxWaitTimer);
      if (minDelayTimer) clearTimeout(minDelayTimer);
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] grid place-items-center p-6 overflow-hidden bg-white"
      role="status"
      aria-live="polite"
      aria-label={t.preloaderLabel}
    >
      <div className="flex flex-col items-center justify-center gap-6">
        <div ref={logoWrapRef} className="opacity-0 will-change-[transform,opacity]">
          <img
            ref={logoRef}
            src={logoImg}
            alt={t.appName}
            className="w-[clamp(124px,26vw,188px)] h-auto object-contain select-none [-webkit-user-drag:none] will-change-transform"
          />
        </div>
        <div
          ref={trackRef}
          className="w-[clamp(140px,36vw,200px)] h-[3px] rounded-full bg-ice overflow-hidden opacity-0"
          aria-hidden="true"
        >
          <div
            ref={barRef}
            className="relative w-full h-full rounded-full bg-brand-blue overflow-hidden origin-left scale-x-0 will-change-transform"
          >
            <span
              ref={shimmerRef}
              className="absolute inset-0 w-[45%] bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.55)_50%,transparent_100%)] will-change-transform"
            />
          </div>
        </div>
      </div>
    </div>
  );
}