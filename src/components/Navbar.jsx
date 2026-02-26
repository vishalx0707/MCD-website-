import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const links = [
    { label: 'Home', path: '/' },
    { label: 'Menu', path: '/menu' },
    { label: 'About', path: '/about' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        {/* Logo */}
        <Link to="/" className="navbar__logo-link" aria-label="McDonald's Home">
          <img
            className="navbar__logo"
            src="https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg"
            alt="McDonald's"
          />
        </Link>

        {/* Desktop links */}
        <div className="navbar__links">
          {links.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`navbar__link ${isActive(item.path) ? 'navbar__link--active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://www.mcdelivery.co.in"
            target="_blank"
            rel="noreferrer"
            className="navbar__cta"
          >
            Order Now
          </a>
        </div>

        {/* Hamburger (mobile only) */}
        <button
          className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
        <div className="mobile-menu__inner">
          <nav className="mobile-menu__nav">
            {links.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`mobile-menu__link ${isActive(item.path) ? 'mobile-menu__link--active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href="https://www.mcdelivery.co.in"
            target="_blank"
            rel="noreferrer"
            className="mobile-menu__cta"
            onClick={() => setMenuOpen(false)}
          >
            Order Now →
          </a>
          <p className="mobile-menu__tagline">Beyond Fast Food.</p>
        </div>
      </div>

      {/* Backdrop */}
      {menuOpen && (
        <div className="mobile-menu__backdrop" onClick={() => setMenuOpen(false)} />
      )}
    </>
  );
};

export default Navbar;
