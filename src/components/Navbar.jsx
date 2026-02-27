import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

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
    { label: 'Home', path: '/', hash: null },
    { label: 'Menu', path: '/menu', hash: null },
    { label: 'About', path: '/about', hash: null },
    { label: 'Support', path: '/', hash: '#support' },
  ];

  // Smooth scroll to a section
  const scrollToHash = (hash) => {
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    setMenuOpen(false);

    if (item.hash) {
      // If we're already on the correct path (assumed Home here), just scroll
      if (location.pathname === item.path) {
        scrollToHash(item.hash);
      } else {
        // Navigate to path first, then scroll after a short delay
        navigate(item.path);
        setTimeout(() => scrollToHash(item.hash), 100);
      }
    } else {
      // Scroll to top if already on the same page, or navigate to path
      if (location.pathname === item.path) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate(item.path);
      }
    }
  };

  const isActive = (item) => {
    if (item.hash) return false;
    return location.pathname === item.path;
  };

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
            <a
              key={item.label}
              href={item.hash || item.path}
              className={`navbar__link ${isActive(item) ? 'navbar__link--active' : ''}`}
              onClick={(e) => handleLinkClick(e, item)}
            >
              {item.label}
            </a>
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
              <a
                key={item.label}
                href={item.hash || item.path}
                className={`mobile-menu__link ${isActive(item) ? 'mobile-menu__link--active' : ''}`}
                onClick={(e) => handleLinkClick(e, item)}
              >
                {item.label}
              </a>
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
