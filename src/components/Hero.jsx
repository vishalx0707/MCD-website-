import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 40;

const Hero = () => {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const subRef = useRef(null);
  const scrollHintRef = useRef(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [allLoaded, setAllLoaded] = useState(false);
  const imagesRef = useRef([]);
  const burgerRef = useRef({ frame: 0 });
  const rafIdRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const hasPlayedRef = useRef(false);
  const tlRef = useRef(null);
  const scrollLockedRef = useRef(true); // START locked

  // Lock scroll immediately on mount — page cannot move until animation plays
  useEffect(() => {
    const lock = () => {
      window.__lenis?.stop();
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    };
    // Lock immediately
    lock();
    // Also lock after a small delay in case Lenis initializes late
    const t = setTimeout(lock, 100);
    return () => clearTimeout(t);
  }, []);

  // Preload frames
  useEffect(() => {
    let mounted = true;
    let done = 0;
    const frames = new Array(FRAME_COUNT).fill(null);

    const loadOne = async (i) => {
      try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = `/burger-frames/ezgif-frame-${(i + 1).toString().padStart(3, '0')}.jpg`;
        });
        if (typeof createImageBitmap === 'function') {
          try {
            const bmp = await createImageBitmap(img);
            if (mounted) frames[i] = bmp;
          } catch {
            if (mounted) frames[i] = img;
          }
        } else {
          if (mounted) frames[i] = img;
        }
      } catch (e) { }
      done++;
      if (mounted) {
        setLoadProgress(Math.floor((done / FRAME_COUNT) * 100));
        if (done === FRAME_COUNT) {
          imagesRef.current = frames;
          setAllLoaded(true);
        }
      }
    };

    for (let i = 0; i < FRAME_COUNT; i++) loadOne(i);
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!allLoaded) return;

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d', { alpha: false });

    const getSize = (img) => ({
      w: img.naturalWidth || img.width,
      h: img.naturalHeight || img.height,
    });

    const drawFrame = (img, alpha) => {
      if (!img) return;
      const { w, h } = getSize(img);
      if (!w || !h) return;
      const imgA = w / h;
      const cvA = canvas.width / canvas.height;
      let dw, dh;
      if (cvA > imgA) { dw = canvas.width; dh = canvas.width / imgA; }
      else { dh = canvas.height; dw = canvas.height * imgA; }
      const dx = (canvas.width - dw) / 2;
      const dy = (canvas.height - dh) / 2;
      if (alpha < 1) ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
      if (alpha < 1) ctx.globalAlpha = 1;
    };

    const render = () => {
      const rawFrame = burgerRef.current.frame;
      const floorIdx = Math.floor(rawFrame);
      const ceilIdx = Math.min(floorIdx + 1, FRAME_COUNT - 1);
      const blend = rawFrame - floorIdx;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawFrame(imagesRef.current[floorIdx], 1);
      if (blend > 0.01 && ceilIdx !== floorIdx) {
        drawFrame(imagesRef.current[ceilIdx], blend);
      }
    };

    let lastFrame = -1;
    const tick = () => {
      const f = burgerRef.current.frame;
      if (Math.abs(f - lastFrame) > 0.01) {
        lastFrame = f;
        render();
      }
      rafIdRef.current = requestAnimationFrame(tick);
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      lastFrame = -1;
      render();
    };

    resize();
    window.addEventListener('resize', resize);
    rafIdRef.current = requestAnimationFrame(tick);

    // Build dismantle timeline
    const tl = gsap.timeline({ paused: true });
    tlRef.current = tl;

    tl.to(burgerRef.current, {
      frame: FRAME_COUNT - 1,
      duration: 2.5,
      ease: 'power2.inOut',
    }, 0);

    tl.to(scrollHintRef.current, {
      opacity: 0,
      duration: 0.3,
    }, 0);

    tl.fromTo(headlineRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      1.5
    );

    tl.fromTo(subRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      1.8
    );

    // ─── Helpers ───
    const lockScroll = () => {
      scrollLockedRef.current = true;
      window.__lenis?.stop();
      window.scrollTo(0, 0);
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    };

    const unlockScroll = () => {
      scrollLockedRef.current = false;
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.__lenis?.start();
    };

    // ─── Core action ───
    const playForward = () => {
      if (isAnimatingRef.current || hasPlayedRef.current) return;
      isAnimatingRef.current = true;
      lockScroll();

      tl.play().then(() => {
        isAnimatingRef.current = false;
        hasPlayedRef.current = true;
        unlockScroll();
      });
    };

    const playReverse = () => {
      if (isAnimatingRef.current || !hasPlayedRef.current) return;
      isAnimatingRef.current = true;
      lockScroll();

      tl.reverse().then(() => {
        isAnimatingRef.current = false;
        hasPlayedRef.current = false;
        // Stay locked — user needs to scroll again to trigger forward
      });
    };

    // ─── Block ALL scroll events when locked ───
    const blockScroll = (e) => {
      if (scrollLockedRef.current || isAnimatingRef.current) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    // ─── WHEEL (Desktop) ───
    const handleWheel = (e) => {
      // Always block if locked or animating
      if (isAnimatingRef.current) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      // Not played yet + scroll down → play forward
      if (!hasPlayedRef.current && e.deltaY > 0) {
        e.preventDefault();
        e.stopPropagation();
        playForward();
        return;
      }

      // Already played + near top + scroll up → reverse
      if (hasPlayedRef.current && window.scrollY < 80 && e.deltaY < 0) {
        e.preventDefault();
        e.stopPropagation();
        playReverse();
        return;
      }
    };

    // ─── TOUCH (Mobile) ───
    let touchStartY = 0;
    let touchTriggered = false;

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
      touchTriggered = false;
    };

    const handleTouchMove = (e) => {
      if (isAnimatingRef.current || touchTriggered) {
        e.preventDefault();
        return;
      }

      const deltaY = touchStartY - e.touches[0].clientY;

      // Swipe UP → dismantle
      if (!hasPlayedRef.current && deltaY > 15) {
        e.preventDefault();
        touchTriggered = true;
        playForward();
        return;
      }

      // Swipe DOWN near top → reassemble
      if (hasPlayedRef.current && window.scrollY < 80 && deltaY < -15) {
        e.preventDefault();
        touchTriggered = true;
        playReverse();
        return;
      }

      // Block scrolling when locked
      if (scrollLockedRef.current) {
        e.preventDefault();
      }
    };

    // Attach listeners — capture phase ensures we run BEFORE Lenis/browser
    window.addEventListener('wheel', handleWheel, { passive: false, capture: true });
    window.addEventListener('wheel', blockScroll, { passive: false });
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('wheel', handleWheel, { capture: true });
      window.removeEventListener('wheel', blockScroll);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      unlockScroll();
      tl.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [allLoaded]);

  return (
    <section ref={sectionRef} className="hero-section" style={{ height: '100vh' }}>
      <div className="hero-sticky">
        {!allLoaded && (
          <div className="hero-loader">
            <div className="hero-loader__track">
              <div className="hero-loader__bar" style={{ width: `${loadProgress}%` }} />
            </div>
            <p className="hero-loader__text">{loadProgress}%</p>
          </div>
        )}

        <canvas ref={canvasRef} className="hero-canvas" style={{ willChange: 'contents' }} />
        <div className="hero-overlay" />

        <div className="hero-tag">
          <span className="hero-tag__dot" />
          McDonald's Reimagined
        </div>

        <div className="hero-headline" ref={headlineRef}>
          <p className="hero-headline__eyebrow">Beyond Fast Food</p>
          <h1 className="hero-headline__title">
            Feel the <br />
            <span className="hero-headline__accent">Crunch.</span>
          </h1>
          <p className="hero-headline__sub" ref={subRef}>
            Every layer. Crafted for you.
          </p>
        </div>

        <div ref={scrollHintRef} className="hero-scroll-hint">
          <div className="hero-scroll-hint__line" />
          <span>Scroll</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
