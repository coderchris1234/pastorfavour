import { Link } from 'react-router-dom';
import { FaCross, FaFire, FaBook, FaHeart, FaGlobe, FaSeedling, FaBullseye, FaEye } from 'react-icons/fa';
import './About.css';

const values = [
  { icon: <FaCross />, title: 'Christ-Centered', desc: 'Everything we do is anchored in the person, work, and teachings of Jesus Christ.' },
  { icon: <FaFire />, title: 'Spirit-Led', desc: 'We pursue the fullness of the Holy Spirit in every area of life and ministry.' },
  { icon: <FaBook />, title: 'Truth-Grounded', desc: 'We are committed to sound, life-giving teaching of the Word of God.' },
  { icon: <FaHeart />, title: 'Love-Driven', desc: 'Our community is built on authentic love — for God, for one another, and for the world.' },
  { icon: <FaGlobe />, title: 'Kingdom-Minded', desc: 'We exist to extend the Kingdom of God beyond the four walls of the church.' },
  { icon: <FaSeedling />, title: 'Growth-Oriented', desc: 'We champion continuous growth — spiritually, mentally, and in every dimension of life.' },
];

export default function About() {
  return (
    <main className="about-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <span className="section-label">Our Story</span>
          <h1>About Continuous Life Church International</h1>
          <p>A community born out of a hunger for God and a passion for transformation.</p>
        </div>
      </section>

      {/* Story */}
      <section className="story-section">
        <div className="container story-inner">
          <div className="story-text">
            <span className="section-label">How It Began</span>
            <h2>Born from a Burning Desire</h2>
            <p>
              Continuous Life Church International was founded on a simple but profound conviction: that the Church is meant to produce believers who are fully awake — conscious of their identity, their calling, and the power they carry in Christ.
            </p>
            <p>
              What began as a small gathering of hungry hearts has grown into a vibrant, Spirit-filled community. We are not just a Sunday service — we are a movement of people committed to living transformed lives every single day.
            </p>
            <p>
              The name "Continuous Life" reflects our belief that the life of God in us is not seasonal or circumstantial. It is continuous, unending, and ever-increasing.
            </p>
          </div>
          <div className="story-highlight">
            <div className="highlight-box">
              <span className="highlight-icon">✨</span>
              <blockquote>
                "We don't just want people to attend church. We want people to become the Church — fully alive, fully conscious, fully transformed."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mv-section">
        <div className="container mv-grid">
          <div className="mv-card mission">
            <span className="mv-icon"><FaBullseye /></span>
            <h3>Our Mission</h3>
            <p>
              To raise conscious believers — men and women who are fully awake to their identity in Christ, equipped with the Word, and empowered by the Spirit to live transformed lives and impact their world.
            </p>
          </div>
          <div className="mv-card vision">
            <span className="mv-icon"><FaEye /></span>
            <h3>Our Vision</h3>
            <p>
              To see a generation of believers who carry the fullness of God's presence into every sphere of society — families, businesses, governments, arts, and beyond — bringing lasting spiritual transformation and Kingdom impact.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">What We Believe</span>
            <h2>Our Core Values</h2>
            <p>These values shape everything we do and who we are becoming.</p>
          </div>
          <div className="values-grid">
            {values.map(v => (
              <div className="value-card" key={v.title}>
                <span className="value-icon">{v.icon}</span>
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container" style={{textAlign: 'center'}}>
          <h2>Come and See for Yourself</h2>
          <p>We'd love to have you join us this Sunday. No dress code, no pressure — just come as you are.</p>
          <div style={{display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '32px'}}>
            <Link to="/services" className="btn-primary">Plan Your Visit</Link>
            <Link to="/contact" className="btn-outline" style={{color: 'var(--deep-blue)', borderColor: 'var(--deep-blue)'}}>Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
