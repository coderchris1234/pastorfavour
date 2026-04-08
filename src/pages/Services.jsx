import { Link } from 'react-router-dom';
import { FaMusic, FaBible, FaPray, FaHandshake, FaCalendarAlt, FaClock, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';
import './Services.css';

const expectations = [
  { icon: <FaMusic />, title: 'Spirit-Filled Worship', desc: 'We begin every service with authentic, heartfelt worship that creates an atmosphere for God\'s presence to move.' },
  { icon: <FaBible />, title: 'Life-Giving Teaching', desc: 'Expect practical, deep, and transformative messages from the Word of God that speak to your real life.' },
  { icon: <FaPray />, title: 'Prayer & Ministry', desc: 'We make space for prayer, ministry, and personal encounters with God. Come expecting to be touched.' },
  { icon: <FaHandshake />, title: 'Warm Community', desc: 'You\'ll be welcomed by a family of genuine, loving people. No judgment — just love and belonging.' },
];

const faqs = [
  { q: 'What should I wear?', a: 'Come as you are. There\'s no dress code. We care more about your heart than your outfit.' },
  { q: 'How long is the service?', a: 'Our Sunday service typically runs between 2 to 2.5 hours, including worship, teaching, and ministry time.' },
  { q: 'Is there something for my kids?', a: 'We\'re building out our children\'s ministry. Reach out to us beforehand so we can best accommodate your family.' },
  { q: 'Do I need to be a Christian to attend?', a: 'Absolutely not. Everyone is welcome — whether you\'re exploring faith, returning to God, or growing deeper.' },
];

export default function Services() {
  return (
    <main className="services-page">
      <section className="page-hero">
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <span className="section-label">Gather With Us</span>
          <h1>Our Services</h1>
          <p>Every Sunday is an opportunity to encounter God, grow in faith, and connect with community.</p>
        </div>
      </section>

      {/* Main Service */}
      <section className="main-service">
        <div className="container">
          <div className="service-feature-card">
            <div className="service-feature-left">
              <span className="section-label">Weekly Gathering</span>
              <h2>Sunday Service</h2>
              <div className="service-time-display">
                <span className="time-big">9:00 AM</span>
                <span className="time-day">Every Sunday</span>
              </div>
              <p>
                Our Sunday service is the heartbeat of everything we do. It's a time to step away from the noise of the week, enter into God's presence, receive His Word, and be refreshed in community.
              </p>
              <p>
                Whether it's your first time or you've been with us for years, every Sunday is a fresh encounter.
              </p>
              <div style={{display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '32px'}}>
                <Link to="/contact" className="btn-primary">Plan Your Visit</Link>
                <a href="https://wa.me/+2348121236382" target="_blank" rel="noreferrer" className="btn-outline" style={{color: 'var(--deep-blue)', borderColor: 'var(--deep-blue)'}}>
                  WhatsApp Us
                </a>
              </div>
            </div>
            <div className="service-feature-right">
              <div className="service-detail-box">
                <div className="detail-item">
                  <span className="detail-icon"><FaCalendarAlt /></span>
                  <div>
                    <strong>Day</strong>
                    <span>Every Sunday</span>
                  </div>
                </div>
                <div className="detail-item">
                  <span className="detail-icon"><FaClock /></span>
                  <div>
                    <strong>Time</strong>
                    <span>9:00 AM</span>
                  </div>
                </div>
                <div className="detail-item">
                  <span className="detail-icon"><FaMapMarkerAlt /></span>
                  <div>
                    <strong>Location</strong>
                    <span>Igando New Town, Lanre Bus Stop</span>
                  </div>
                </div>
                <div className="detail-item">
                  <span className="detail-icon"><FaUsers /></span>
                  <div>
                    <strong>Who's Welcome</strong>
                    <span>Everyone — come as you are</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="expect-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">First Time?</span>
            <h2>What to Expect</h2>
            <p>Here's a glimpse of what a typical Sunday looks like at Continuous Life Church.</p>
          </div>
          <div className="expect-grid">
            {expectations.map(e => (
              <div className="expect-card" key={e.title}>
                <span className="expect-icon">{e.icon}</span>
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="faq-section">
        <div className="container faq-inner">
          <div className="faq-header">
            <span className="section-label">Questions?</span>
            <h2>First-Timer FAQs</h2>
            <p>We know visiting a new church can feel like a big step. Here are answers to common questions.</p>
          </div>
          <div className="faq-list">
            {faqs.map(f => (
              <div className="faq-item" key={f.q}>
                <h4>{f.q}</h4>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div className="container" style={{textAlign: 'center'}}>
          <h2>We Can't Wait to Meet You</h2>
          <p>Take the step. Come this Sunday. You belong here.</p>
          <div style={{display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '32px'}}>
            <Link to="/contact" className="btn-primary">Get Directions</Link>
            <a href="https://www.instagram.com/continuouslifechurch_/" target="_blank" rel="noreferrer" className="btn-outline">Follow Us</a>
          </div>
        </div>
      </section>
    </main>
  );
}
