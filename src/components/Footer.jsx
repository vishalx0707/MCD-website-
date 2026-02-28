import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer" id="support">
      <div className="footer__inner">
        <div className="footer__top">
          {/* Brand */}
          <div>
            <Link to="/">
              <img
                className="footer__brand-logo"
                src="https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg"
                alt="McDonald's"
              />
            </Link>
            <p className="footer__brand-desc">
              Bringing the world's most iconic flavours to the modern digital era.
              Reimagined for a premium dining experience that delights every sense.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="footer__col-heading">Explore</h4>
            <ul className="footer__col-links">
              <li><Link to="/menu" className="footer__col-link">Menu</Link></li>
              <li><Link to="/about" className="footer__col-link">Our Story</Link></li>
              <li><Link to="/about" className="footer__col-link">Careers</Link></li>
              <li><a href="#" className="footer__col-link">Locations</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="footer__col-heading">Support</h4>
            <ul className="footer__col-links">
              <li><a href="#" className="footer__col-link">Contact</a></li>
              <li><a href="#" className="footer__col-link">Feedback</a></li>
              <li><a href="#" className="footer__col-link">Find Us</a></li>
              <li><a href="#" className="footer__col-link">Allergens</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="footer__col-heading">Social</h4>
            <ul className="footer__col-links">
              <li><a href="#" className="footer__col-link">Instagram</a></li>
              <li><a href="#" className="footer__col-link">Twitter / X</a></li>
              <li><a href="#" className="footer__col-link">YouTube</a></li>
              <li><a href="#" className="footer__col-link">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 MCD Reimagined. All rights reserved.</p>
          <p>Privacy Policy · Terms of Service</p>
        </div>
        <div className="footer__ai-credit">
          Tools for iteration: Claude, Gemini
        </div>
      </div>
    </footer>
  );
};

export default Footer;
