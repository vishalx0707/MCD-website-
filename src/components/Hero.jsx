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
  const bitmapsRef = useRef([]);
  const burgerRef = useRef({ frame: 0 });
  const rafIdRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const hasPlayedRef = useRef(false);
  const tlRef = useRef(null);

  // Preload + decode
  useEffect(() => {
    let mounted = true;
    let done = 0;
    const bitmaps = new Array(FRAME_COUNT).fill(null);

    const loadOne = async (i) => {
      try {
        const img = new Image();
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = `/burger-frames/ezgif-frame-${(i + 1).toString().padStart(3, '0')}.jpg`;
        });
        const bmp = await createImageBitmap(img);
        if (mounted) bitmaps[i] = bmp;
      } catch (e) { }
      done++;
      if (mounted) {
        setLoadProgress(Math.floor((done / FRAME_COUNT) * 100));
        if (done === FRAME_COUNT) {
          bitmapsRef.current = bitmaps;
          setAllLoaded(true);
        }
      }
    };

    for (let i = 0; i < FRAME_COUNT; i++) loadOne(i);
    return () => { mounted = false; bitmaps.forEach(b => b?.close?.()); };
  }, []);

  useEffect(() => {
    if (!allLoaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });

    const drawBitmap = (bmp, alpha) => {
      if (!bmp) return;
      const bmpA = bmp.width / bmp.height;
      const cvA = canvas.width / canvas.height;
      let dw, dh;
      if (cvA > bmpA) { dw = canvas.width; dh = canvas.width / bmpA; }
      else { dh = canvas.height; dw = canvas.height * bmpA; }
      const dx = (canvas.width - dw) / 2;
      const dy = (canvas.height - dh) / 2;
      if (alpha < 1) ctx.globalAlpha = alpha;
      ctx.drawImage(bmp, dx, dy, dw, dh);
      if (alpha < 1) ctx.globalAlpha = 1;
    };

    const render = () => {
      const rawFrame = burgerRef.current.frame;
      const floorIdx = Math.floor(rawFrame);
      const ceilIdx = Math.min(floorIdx + 1, FRAME_COUNT - 1);
      const blend = rawFrame - floorIdx;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawBitmap(bitmapsRef.current[floorIdx], 1);
      if (blend > 0.01 && bitmapsRef.current[ceilIdx] !== bitmapsRef.current[floorIdx]) {
        drawBitmap(bitmapsRef.current[ceilIdx], blend);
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

    // Build dismantle timeline (paused)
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

    // Freeze Lenis + native scroll
    const freezeScroll = () => {
      window.__lenis?.stop();
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    };

    const unfreezeScroll = () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.__lenis?.start();
    };

    // On wheel: trigger animation, block ALL scrolling
    const handleWheel = (e) => {
      if (isAnimatingRef.current) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      // Scroll DOWN at top → play dismantle animation
      if (!hasPlayedRef.current && window.scrollY <= 5 && e.deltaY > 0) {
        e.preventDefault();
        e.stopPropagation();
        isAnimatingRef.current = true;

        window.scrollTo(0, 0);
        freezeScroll();

        tl.play().then(() => {
          isAnimatingRef.current = false;
          hasPlayedRef.current = true;
          unfreezeScroll();
        });
        return;
      }

      // Scroll UP near top → reverse animation (reassemble)
      if (hasPlayedRef.current && window.scrollY < 50 && e.deltaY < 0) {
        e.preventDefault();
        e.stopPropagation();
        isAnimatingRef.current = true;

        window.scrollTo(0, 0);
        freezeScroll();

        tl.reverse().then(() => {
          isAnimatingRef.current = false;
          hasPlayedRef.current = false;
          unfreezeScroll();
        });
        return;
      }
    };

    // ─── TOUCH SUPPORT (Mobile) ───
    let touchStartY = 0;
    let touchHandled = false;

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
      touchHandled = false;
    };

    const handleTouchMove = (e) => {
      if (isAnimatingRef.current) {
        e.preventDefault();
        return;
      }
      if (touchHandled) return;

      const deltaY = touchStartY - e.touches[0].clientY;
      const threshold = 30; // min swipe distance in px

      // Swipe UP (finger moves up = scroll down) → dismantle
      if (!hasPlayedRef.current && window.scrollY <= 5 && deltaY > threshold) {
        e.preventDefault();
        touchHandled = true;
        isAnimatingRef.current = true;

        window.scrollTo(0, 0);
        freezeScroll();

        tl.play().then(() => {
          isAnimatingRef.current = false;
          hasPlayedRef.current = true;
          unfreezeScroll();
        });
        return;
      }

      // Swipe DOWN (finger moves down = scroll up) → reassemble
      if (hasPlayedRef.current && window.scrollY < 50 && deltaY < -threshold) {
        e.preventDefault();
        touchHandled = true;
        isAnimatingRef.current = true;

        window.scrollTo(0, 0);
        freezeScroll();

        tl.reverse().then(() => {
          isAnimatingRef.current = false;
          hasPlayedRef.current = false;
          unfreezeScroll();
        });
        return;
      }
    };

    // Use capture phase to intercept before Lenis
    window.addEventListener('wheel', handleWheel, { passive: false, capture: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true, capture: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false, capture: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('wheel', handleWheel, { capture: true });
      window.removeEventListener('touchstart', handleTouchStart, { capture: true });
      window.removeEventListener('touchmove', handleTouchMove, { capture: true });
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      unfreezeScroll();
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
