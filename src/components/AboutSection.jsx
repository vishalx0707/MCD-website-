import React from 'react';

const AboutSection = () => {
    return (
        <section className="about-section" id="about">
            <div className="about-section__inner">

                {/* Top header row */}
                <div className="about-section__header">
                    <p className="about-section__eyebrow">Our Story</p>
                    <h2 className="about-section__title">
                        More Than<br />Just Burgers
                    </h2>
                    <p className="about-section__intro">
                        McDonald's reimagined. We're taking the classics you love and
                        presenting them in a way you've never seen before. Quality,
                        consistency, and a premium digital experience.
                    </p>
                </div>

                {/* Hero image */}
                <div className="about-section__image-wrap">
                    <img
                        src="/about-hero.jpg"
                        alt="McDonald's restaurant exterior at night"
                        className="about-section__image"
                    />
                    <div className="about-section__image-overlay">
                        <span className="about-section__image-tag">Est. 1955</span>
                    </div>
                </div>

                {/* Content grid */}
                <div className="about-section__grid">
                    <div className="about-section__card">
                        <span className="about-section__card-number">01</span>
                        <h3 className="about-section__card-title">Food Quality</h3>
                        <p className="about-section__card-desc">
                            We source our ingredients from the finest local producers,
                            ensuring that every bite meets our gold standard. From farm to table,
                            quality is never compromised.
                        </p>
                    </div>

                    <div className="about-section__card">
                        <span className="about-section__card-number">02</span>
                        <h3 className="about-section__card-title">Sustainability</h3>
                        <p className="about-section__card-desc">
                            We're committed to reducing our environmental footprint. From
                            eco-friendly packaging to responsible sourcing, we're building
                            a better future — one meal at a time.
                        </p>
                    </div>

                    <div className="about-section__card">
                        <span className="about-section__card-number">03</span>
                        <h3 className="about-section__card-title">Community</h3>
                        <p className="about-section__card-desc">
                            More than just a restaurant — we're a gathering place. From
                            Ronald McDonald House to local youth programs, we invest in
                            the communities we serve.
                        </p>
                    </div>

                    <div className="about-section__card">
                        <span className="about-section__card-number">04</span>
                        <h3 className="about-section__card-title">Innovation</h3>
                        <p className="about-section__card-desc">
                            Digital ordering, AI-powered kitchens, and seamless delivery —
                            we're constantly pushing boundaries to make your experience
                            faster, smarter, and more delightful.
                        </p>
                    </div>
                </div>

                {/* Stats bar */}
                <div className="about-section__stats">
                    <div className="about-section__stat">
                        <span className="about-section__stat-label" style={{ marginBottom: '8px' }}>Designed & Built By</span>
                        <span className="about-section__stat-number" style={{ fontSize: '2.5rem' }}>Vishal</span>
                    </div>

                    <div className="about-section__stat">
                        <span className="about-section__stat-label" style={{ marginBottom: '8px' }}>Tech Stack</span>
                        <span className="about-section__stat-number" style={{ fontSize: '1.5rem', lineHeight: '1.2' }}>React & Vite<br />GSAP & Lenis</span>
                    </div>

                    <div className="about-section__stat" style={{ opacity: 0.6 }}>
                        <span className="about-section__stat-label" style={{ marginBottom: '8px' }}>Tools for iteration</span>
                        <span className="about-section__stat-number" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '1.4rem' }}>
                            <img src="/claude.jpg" alt="Claude Logo" width="24" height="24" style={{ borderRadius: '4px', filter: 'grayscale(100%) brightness(150%)', opacity: 0.8 }} />
                            Claude
                        </span>
                    </div>

                    <div className="about-section__stat" style={{ opacity: 0.6 }}>
                        <span className="about-section__stat-label" style={{ marginBottom: '8px' }}>Tools for iteration</span>
                        <span className="about-section__stat-number" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '1.4rem', fontWeight: 500 }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.8 }}>
                                <path d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z" />
                            </svg>
                            Gemini
                        </span>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutSection;
