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

  // Preload all frames immediately
  useEffect(() => {
    const images = [];
    let loaded = 0;

    const onLoad = () => {
      loaded++;
      setLoadProgress(Math.floor((loaded / FRAME_COUNT) * 100));
      if (loaded === FRAME_COUNT) {
        setAllLoaded(true);
      }
    };

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.onload = onLoad;
      img.onerror = onLoad;
      img.src = `/burger-frames/ezgif-frame-${(i + 1).toString().padStart(3, '0')}.jpg`;
      images.push(img);
    }
    imagesRef.current = images;

    return () => {
      images.forEach(img => { img.onload = null; img.onerror = null; });
    };
  }, []);

  // Set up canvas & GSAP after all images loaded
  useEffect(() => {
    if (!allLoaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render(burgerRef.current.frame);
    };

    const render = (frameIndex) => {
      const img = imagesRef.current[Math.round(frameIndex)];
      if (!img || !img.complete) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Cover the canvas maintaining aspect ratio
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = canvas.width / canvas.height;
      let drawW, drawH, drawX, drawY;
      if (canvasAspect > imgAspect) {
        drawW = canvas.width;
        drawH = canvas.width / imgAspect;
      } else {
        drawH = canvas.height;
        drawW = canvas.height * imgAspect;
      }
      drawX = (canvas.width - drawW) / 2;
      drawY = (canvas.height - drawH) / 2;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    };

    resize();
    window.addEventListener('resize', resize);

    // Draw first frame immediately
    render(0);

    // Main scroll-driven animation
    gsap.to(burgerRef.current, {
      frame: FRAME_COUNT - 1,
      snap: 'frame',
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
      },
      onUpdate: () => render(burgerRef.current.frame),
    });

    // Headline fade in at 60% scroll progress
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

    // Fade out scroll hint quickly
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
        {/* Loading overlay */}
        {!allLoaded && (
          <div className="hero-loader">
            <div className="hero-loader__track">
              <div className="hero-loader__bar" style={{ width: `${loadProgress}%` }} />
            </div>
            <p className="hero-loader__text">{loadProgress}%</p>
          </div>
        )}

        {/* Canvas */}
        <canvas ref={canvasRef} className="hero-canvas" />

        {/* Dark gradient overlay for text readability */}
        <div className="hero-overlay" />

        {/* Top-left tag */}
        <div className="hero-tag">
          <span className="hero-tag__dot" />
          McDonald's Reimagined
        </div>

        {/* Center headline (appears mid-scroll) */}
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

        {/* Scroll hint */}
        <div ref={scrollHintRef} className="hero-scroll-hint">
          <div className="hero-scroll-hint__line" />
          <span>Scroll</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
