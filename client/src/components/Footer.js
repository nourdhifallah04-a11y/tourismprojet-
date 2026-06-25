import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer-dark">
      {/* Partie principale du Footer */}
      <div className="container footer-main-inner">
        
        {/* Colonne 1 : Logo & À propos */}
        <div className="footer-column brand-info-col">
          <div className="footer-logo-box">
            <span className="f-logo-sub">TOGETHER WITH</span>
            <div className="f-logo-main">DiscoverTunisia</div>
            <div className="f-logo-stars">★★★★★</div>
          </div>
          <p className="footer-about-text">
           Together with DiscoverTunisia, vivez une immersion authentique au cœur d'une terre millénaire et de paysages à couper le souffle.
          </p>
          <Link to="/about" className="footer-readmore">Read More <span>▸</span></Link>
        </div>

        {/* Colonne 2 : Destinations (Travel Specialists) */}
        <div className="footer-column">
          <h4 className="footer-col-title">Travel Specialists</h4>
          <ul className="footer-links-list">
            <li><Link to="/destinations">Home </Link></li>
            <li><Link to="/destinations"> Destination </Link></li>
            <li><Link to="/destinations"> Hotel </Link></li>
            <li><Link to="/destinations"> Tours </Link></li>
             <li><Link to="/destinations"> Contact</Link></li>

          </ul>
        </div>

        {/* Colonne 3 : Notre Twitter (ou Actualités) */}
        <div className="footer-column">
          <h4 className="footer-col-title">Our Twitter</h4>
          <div className="twitter-tweet-item">
            <p><span className="twitter-handle">@DiscoverTunisia</span> Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
            <span className="tweet-date">5 months ago</span>
          </div>
          <div className="twitter-tweet-item">
            <p><span className="twitter-handle">@DiscoverTunisia</span> Let yourself be guided by the light of the Mediterranean and the magic of the desert.</p>
            <span className="tweet-date">5 months ago</span>
          </div>
        </div>

        {/* Colonne 4 : Newsletter */}
        <div className="footer-column">
          <h4 className="footer-col-title">Newsletter</h4>
          <p className="newsletter-desc">Inspiration, ideas, news and your feedback.</p>
          <form className="footer-newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Email Address" required />
            <button type="submit" className="newsletter-submit-btn">SUBMIT</button>
          </form>
          <div className="footer-contact-phone">
            📞 1-917-338-6831
            <span className="phone-sub-label">support@ DiscoverTunisia</span>
          </div>
        </div>

      </div>

      {/* Barre de Copyright tout en bas */}
      <div className="footer-copyright-bottom">
        <div className="container footer-bottom-inner">
          <p>Copyright © 2026 GRIDSUME. Privacy Policy | About Us | FAQ | Contact Support</p>
          <p className="designer-tag">Designed by Gridgum</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;