import pastorImg from '../../public/pastor.jpg';
import { FaInstagram, FaChurch, FaFire } from 'react-icons/fa';
import './Pastor.css';

export default function Pastor() {
  return (
    <main className="pastor-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <span className="section-label">Leadership</span>
          <h1>Meet Our Lead Pastor</h1>
          <p>A catalyst of hunger and love for God.</p>
        </div>
      </section>

      {/* Pastor Profile */}
      <section className="pastor-profile">
        <div className="container pastor-inner">
          <div className="pastor-image-wrap">
            <div className="pastor-img-frame">
              <img src={pastorImg} alt="Lead Pastor - Continuous Life Church" />
            </div>
            <div className="pastor-socials">
              <a href="https://www.instagram.com/favouroriero/" target="_blank" rel="noreferrer" className="pastor-social-link">
                <FaInstagram size={20} />
                @favouroriero
              </a>
            </div>
          </div>

          <div className="pastor-bio">
            <span className="section-label">Lead Pastor</span>
            <h2>Pastor Favour Oriero</h2>
            <p className="pastor-tagline">A Catalyst of Hunger and Love for God</p>

            <div className="pastor-bio-text">
              <p>
                Pastor Favour Oriero is the Lead Pastor of Continuous Life Church International and the Convener of The Pentecost Experience — a gathering that has become a significant platform for Spirit-filled encounters, deep worship, and the demonstration of God's power.
              </p>
              <p>
                His ministry is marked by a burning passion to see believers move beyond surface-level Christianity into a deep, conscious, and transformative relationship with God. He carries a unique grace to stir hunger — for the Word, for the Spirit, and for the fullness of what God has made available to every believer.
              </p>
              <p>
                Through his teaching and leadership, Pastor Favour consistently challenges believers to rise into their true identity in Christ — not just knowing about God, but truly knowing Him and being known by Him.
              </p>
            </div>

            <div className="pastor-roles">
              <div className="role-badge">
                <span><FaChurch /></span>
                <div>
                  <strong>Lead Pastor</strong>
                  <span>Continuous Life Church International</span>
                </div>
              </div>
              <div className="role-badge">
                <span><FaFire /></span>
                <div>
                  <strong>Convener</strong>
                  <a href="https://www.instagram.com/thepentecostexperience_/" target="_blank" rel="noreferrer">The Pentecost Experience</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="pastor-quote-section">
        <div className="container">
          <div className="pastor-quote-card">
            <span className="quote-mark">"</span>
            <blockquote>
              I am a catalyst of hunger and love for God. My greatest desire is to see a generation that doesn't just know about God — but truly knows Him, loves Him, and carries His presence into every corner of the earth.
            </blockquote>
            <cite>— Pastor Favour Oriero</cite>
          </div>
        </div>
      </section>

      {/* Pentecost Experience */}
      <section className="pentecost-section">
        <div className="container pentecost-inner">
          <div className="pentecost-text">
            <span className="section-label">Ministry Initiative</span>
            <h2>The Pentecost Experience</h2>
            <p>
              The Pentecost Experience is a Spirit-filled gathering convened by Pastor Favour Oriero, designed to create an atmosphere for genuine encounters with the Holy Spirit. It is a space where believers come hungry and leave transformed.
            </p>
            <p>
              Through worship, the Word, and the move of the Spirit, The Pentecost Experience has become a significant touchpoint for spiritual awakening and renewal.
            </p>
            <a
              href="https://www.instagram.com/thepentecostexperience_/"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              style={{marginTop: '24px', display: 'inline-block'}}
            >
              Follow on Instagram
            </a>
          </div>
          <div className="pentecost-card">
            <div className="fire-icon"><FaFire /></div>
            <h3>The Pentecost Experience</h3>
            <p>A gathering for Spirit-filled encounters</p>
            <p className="pentecost-handle">@thepentecostexperience_</p>
          </div>
        </div>
      </section>
    </main>
  );
}
