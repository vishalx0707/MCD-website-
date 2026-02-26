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
  const lastFrameRef = useRef(-1);

  // Preload all frames and pre-decode them into ImageBitmaps
  useEffect(() => {
    let mounted = true;
    let done = 0;
    const bitmaps = new Array(FRAME_COUNT).fill(null);

    const loadOne = async (i) => {
      try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = `/burger-frames/ezgif-frame-${(i + 1).toString().padStart(3, '0')}.jpg`;
        });
        // Pre-decode into GPU-ready bitmap — makes drawImage ~10x faster
        const bmp = await createImageBitmap(img);
        if (mounted) bitmaps[i] = bmp;
      } catch (e) {
        // frame failed to load, leave null
      }
      done++;
      if (mounted) {
        setLoadProgress(Math.floor((done / FRAME_COUNT) * 100));
        if (done === FRAME_COUNT) {
          imagesRef.current = bitmaps;
          setAllLoaded(true);
        }
      }
    };

    // Load all in parallel
    for (let i = 0; i < FRAME_COUNT; i++) loadOne(i);

    return () => {
      mounted = false;
      bitmaps.forEach(b => b && b.close && b.close());
    };
  }, []);

  // Set up canvas & GSAP after all images loaded
  useEffect(() => {
    if (!allLoaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      lastFrameRef.current = -1; // force redraw
      render(burgerRef.current.frame);
    };

    const render = (frameIndex) => {
      const idx = Math.round(frameIndex);
      // Skip if same frame — no wasted GPU draws
      if (idx === lastFrameRef.current) return;
      lastFrameRef.current = idx;

      const bmp = imagesRef.current[idx];
      if (!bmp) return;

      // Cover-fit
      const bmpAspect = bmp.width / bmp.height;
      const cvAspect = canvas.width / canvas.height;
      let dw, dh, dx, dy;
      if (cvAspect > bmpAspect) {
        dw = canvas.width;
        dh = canvas.width / bmpAspect;
      } else {
        dh = canvas.height;
        dw = canvas.height * bmpAspect;
      }
      dx = (canvas.width - dw) / 2;
      dy = (canvas.height - dh) / 2;
      ctx.drawImage(bmp, dx, dy, dw, dh);
    };

    resize();
    window.addEventListener('resize', resize);
    render(0);

    // Main scroll-driven animation — scrub 0.8 for responsive yet smooth
    gsap.to(burgerRef.current, {
      frame: FRAME_COUNT - 1,
      snap: 'frame',
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8,
      },
      onUpdate: () => render(burgerRef.current.frame),
    });

    // Headline fade in
    gsap.fromTo(headlineRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 1,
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
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '60% bottom',
          end: '75% bottom',
          scrub: 1,
        }
      }
    );

    // Fade out scroll hint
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

        <canvas ref={canvasRef} className="hero-canvas" />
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
