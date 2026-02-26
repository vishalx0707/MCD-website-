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

  // Preload + pre-decode all frames into GPU-ready ImageBitmaps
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
      } catch (e) { /* skip broken frame */ }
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

    return () => {
      mounted = false;
      bitmaps.forEach(b => b?.close?.());
    };
  }, []);

  useEffect(() => {
    if (!allLoaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });

    // Cover-fit helper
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

    // SMOOTH INTERPOLATION: blend between frame A and frame B
    const render = () => {
      const rawFrame = burgerRef.current.frame;
      const floorIdx = Math.floor(rawFrame);
      const ceilIdx = Math.min(floorIdx + 1, FRAME_COUNT - 1);
      const blend = rawFrame - floorIdx; // 0.0 to 0.99

      const bmpA = bitmapsRef.current[floorIdx];
      const bmpB = bitmapsRef.current[ceilIdx];

      // Clear and draw base frame at full opacity
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawBitmap(bmpA, 1);

      // If between frames, crossfade the next frame on top
      if (blend > 0.01 && bmpB && bmpB !== bmpA) {
        drawBitmap(bmpB, blend);
      }
    };

    // Use rAF loop for buttery rendering decoupled from scroll events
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

    // Scroll-driven animation — NO snap so we get smooth fractional frames
    gsap.to(burgerRef.current, {
      frame: FRAME_COUNT - 1,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
      },
    });

    // Headline
    gsap.fromTo(headlineRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '55% bottom',
          end: '70% bottom',
          scrub: 1,
        }
      }
    );

    // Sub text
    gsap.fromTo(subRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '60% bottom',
          end: '75% bottom',
          scrub: 1,
        }
      }
    );

    // Scroll hint fade out
    gsap.to(scrollHintRef.current, {
      opacity: 0,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '10% top',
        scrub: 1,
      }
    });

    return () => {
      window.removeEventListener('resize', resize);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [allLoaded]);

  return (
    <section ref={sectionRef} className="hero-section">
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
