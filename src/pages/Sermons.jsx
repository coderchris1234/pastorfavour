import './Sermons.css';

const sermons = [
  {
    id: 1,
    title: 'Conscious Living: Awakening to Your Identity in Christ',
    speaker: 'Pastor Favour Oriero',
    date: 'March 30, 2025',
    category: 'Identity',
    youtubeId: null,
  },
  {
    id: 2,
    title: 'The Continuous Life: Understanding the Unending Flow of God',
    speaker: 'Pastor Favour Oriero',
    date: 'March 23, 2025',
    category: 'Faith',
    youtubeId: null,
  },
  {
    id: 3,
    title: 'Hunger: The Currency of the Kingdom',
    speaker: 'Pastor Favour Oriero',
    date: 'March 16, 2025',
    category: 'Spiritual Growth',
    youtubeId: null,
  },
  {
    id: 4,
    title: 'Transformation Starts in the Mind',
    speaker: 'Pastor Favour Oriero',
    date: 'March 9, 2025',
    category: 'Transformation',
    youtubeId: null,
  },
  {
    id: 5,
    title: 'The Pentecost Experience: Fire That Never Goes Out',
    speaker: 'Pastor Favour Oriero',
    date: 'March 2, 2025',
    category: 'Holy Spirit',
    youtubeId: null,
  },
  {
    id: 6,
    title: 'Purpose Over Pressure: Living from Calling, Not Crisis',
    speaker: 'Pastor Favour Oriero',
    date: 'February 23, 2025',
    category: 'Purpose',
    youtubeId: null,
  },
];

const categories = ['All', 'Identity', 'Faith', 'Spiritual Growth', 'Transformation', 'Holy Spirit', 'Purpose'];

import { useState } from 'react';

export default function Sermons() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? sermons
    : sermons.filter(s => s.category === activeCategory);

  return (
    <main className="sermons-page">
      <section className="page-hero">
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <span className="section-label">Media & Messages</span>
          <h1>Sermons</h1>
          <p>Transformative messages to feed your spirit and sharpen your mind.</p>
        </div>
      </section>

      {/* Featured */}
      <section className="featured-sermon">
        <div className="container">
          <span className="section-label">Latest Message</span>
          <div className="featured-card">
            <div className="featured-video">
              <div className="video-placeholder">
                <span className="play-icon">▶</span>
                <p>Latest Sermon</p>
                <span>Video coming soon — follow us on Instagram for updates</span>
              </div>
            </div>
            <div className="featured-info">
              <span className="sermon-category">Identity</span>
              <h2>Conscious Living: Awakening to Your Identity in Christ</h2>
              <p className="sermon-meta">Pastor Favour Oriero · March 30, 2025</p>
              <p className="sermon-desc">
                In this powerful message, Pastor Favour unpacks what it truly means to be conscious — fully awake to who you are in Christ, what you carry, and how that changes everything about how you live.
              </p>
              <a
                href="https://www.instagram.com/continuouslifechurch_/"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{marginTop: '24px', display: 'inline-block'}}
              >
                Watch on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* All Sermons */}
      <section className="all-sermons">
        <div className="container">
          <div className="sermons-header">
            <h2>All Messages</h2>
            <div className="category-filters">
              {categories.map(c => (
                <button
                  key={c}
                  className={`filter-btn${activeCategory === c ? ' active' : ''}`}
                  onClick={() => setActiveCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="sermons-grid">
            {filtered.map(s => (
              <div className="sermon-card" key={s.id}>
                <div className="sermon-thumb">
                  <span className="play-btn">▶</span>
                </div>
                <div className="sermon-info">
                  <span className="sermon-category">{s.category}</span>
                  <h3>{s.title}</h3>
                  <p className="sermon-meta">{s.speaker} · {s.date}</p>
                  <a
                    href="https://www.instagram.com/continuouslifechurch_/"
                    target="_blank"
                    rel="noreferrer"
                    className="sermon-link"
                  >
                    Watch Message →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube CTA */}
      <section className="media-cta">
        <div className="container" style={{textAlign: 'center'}}>
          <span className="section-label">Stay Connected</span>
          <h2>Never Miss a Message</h2>
          <p>Follow us on Instagram for the latest sermons, clips, and updates from Continuous Life Church.</p>
          <div style={{display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '32px'}}>
            <a href="https://www.instagram.com/continuouslifechurch_/" target="_blank" rel="noreferrer" className="btn-primary">
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
