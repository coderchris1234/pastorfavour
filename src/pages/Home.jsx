import { Link } from 'react-router-dom';
import { FaBook, FaMusic, FaHandshake, FaSeedling, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import './Home.css';

const pillars = [
  { icon: <FaBook />, title: 'The Word', desc: 'Deep, transformative teaching rooted in Scripture that shapes how you think, live, and lead.' },
  { icon: <FaMusic />, title: 'Worship', desc: 'Encountering God through authentic, spirit-filled worship that ushers in His presence.' },
  { icon: <FaHandshake />, title: 'Community', desc: 'A family of believers walking together in love, accountability, and genuine connection.' },
  { icon: <FaSeedling />, title: 'Growth', desc: 'Intentional discipleship that moves you from where you are to where God has called you to be.' },
];

export default function Home() {
  return (
    <main className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="section-label">Welcome to</span>
          <h1>Raising Conscious Believers<br />for a Transformed Life</h1>
          <p className="hero-sub">
            Discover your purpose, deepen your faith, and encounter God in a community built on love, truth, and spiritual growth.
          </p>
          <div className="hero-info">
            <span><FaMapMarkerAlt style={{marginRight: '6px'}} />Every Sunday at 9:00 AM</span>
          </div>
          <div className="hero-btns">
            <Link to="/services" className="btn-primary">Join Us This Sunday</Link>
            <Link to="/sermons" className="btn-outline">Watch Sermons</Link>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <span />
        </div>
      </section>

      {/* Intro */}
      <section className="intro">
        <div className="container intro-inner">
          <div className="intro-text">
            <span className="section-label">Who We Are</span>
            <h2>A Church Built on Purpose and Presence</h2>
            <p>
              Continuous Life Church International is a Spirit-filled community committed to raising believers who are fully awake to their identity in Christ. We believe that transformation begins with consciousness — knowing who you are, whose you are, and what you carry.
            </p>
            <p>
              Whether you're just beginning your faith journey or looking to go deeper, you'll find a home here.
            </p>
            <Link to="/about" className="btn-primary" style={{marginTop: '24px'}}>Learn More About Us</Link>
          </div>
          <div className="intro-card">
            <div className="service-card">
              <span className="service-icon"><FaClock /></span>
              <h3>Sunday Service</h3>
              <p className="service-time">9:00 AM</p>
              <p>Come as you are. Leave transformed.</p>
              <Link to="/services" className="btn-primary" style={{marginTop: '20px', fontSize: '0.85rem', padding: '12px 24px'}}>Plan Your Visit</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="pillars">
        <div className="container">
          <div className="section-header">
            <span className="section-label">What We Stand On</span>
            <h2>Our Four Pillars</h2>
            <p>Everything we do flows from these core commitments.</p>
          </div>
          <div className="pillars-grid">
            {pillars.map(p => (
              <div className="pillar-card" key={p.title}>
                <span className="pillar-icon">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <h2>Ready to Take the Next Step?</h2>
          <p>Join us this Sunday and experience what it means to live a continuous, transformed life in Christ.</p>
          <div className="hero-btns">
            <Link to="/contact" className="btn-primary">Get in Touch</Link>
            <a href="https://wa.me/+2348121236382" target="_blank" rel="noreferrer" className="btn-outline">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
