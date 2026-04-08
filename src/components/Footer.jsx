import { Link } from 'react-router-dom';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import logo from '../../public/continuos.jpg';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={logo} alt="Continuous Life Church" />
            <p>Raising conscious believers for a transformed life. Every Sunday at 9:00 AM.</p>
            <div className="footer-socials">
              <a href="https://www.instagram.com/continuouslifechurch_/" target="_blank" rel="noreferrer" aria-label="Church Instagram">
                <FaInstagram size={18} />
              </a>
              <a href="https://www.instagram.com/favouroriero/" target="_blank" rel="noreferrer" aria-label="Pastor Instagram">
                <FaInstagram size={18} />
              </a>
              <a href="https://wa.me/+2348121236382" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {[['/', 'Home'], ['/about', 'About Us'], ['/pastor', 'Our Pastor'], ['/services', 'Services'], ['/sermons', 'Sermons'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Service Times</h4>
            <p>Sunday Service</p>
            <p className="time">9:00 AM</p>
            <p style={{marginTop: '16px'}}>Join us every Sunday for worship, the Word, and community.</p>
          </div>

          <div className="footer-col">
            <h4>Connect</h4>
            <p>
              <a href="https://www.instagram.com/continuouslifechurch_/" target="_blank" rel="noreferrer">@continuouslifechurch_</a>
            </p>
            <p style={{marginTop: '8px'}}>
              <a href="https://www.instagram.com/thepentecostexperience_/" target="_blank" rel="noreferrer">The Pentecost Experience</a>
            </p>
            <p style={{marginTop: '16px', color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem'}}>
              Raising conscious believers for a transformed life.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Continuous Life Church International. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
