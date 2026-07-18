import CopyrightYear from "./CopyrightYear";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#top" className="logo logo-footer">
            <span className="logo-mark">SJ</span>
            <span className="logo-text">Siraj Jewellers</span>
          </a>
          <p className="footer-tagline">Timeless Elegance. Crafted in Gold.</p>
        </div>
        <div className="footer-links">
          <h4 className="footer-heading">Quick Links</h4>
          <ul>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#collections">Collections</a>
            </li>
            <li>
              <a href="#gallery">Gallery</a>
            </li>
            <li>
              <a href="#offers">Offers</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
        <div className="footer-social">
          <h4 className="footer-heading">Follow Us</h4>
          <div className="social-icons">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href="https://wa.me/919948356838" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          &copy; <CopyrightYear /> Siraj Jewellers. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
