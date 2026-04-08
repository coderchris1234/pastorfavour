import { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    const text = `Hello Continuous Life Church 👋\n\nName: ${form.name}\nEmail: ${form.email}${form.phone ? `\nPhone: ${form.phone}` : ''}\n\nMessage:\n${form.message}`;
    const url = `https://wa.me/+2348121236382?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noreferrer');
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      <section className="page-hero">
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <span className="section-label">Get in Touch</span>
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Reach out and let's connect.</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-inner">
          {/* Info */}
          <div className="contact-info">
            <span className="section-label">Find Us</span>
            <h2>We're Here for You</h2>
            <p>Whether you have a question, need prayer, or just want to know more about us — don't hesitate to reach out.</p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <span className="contact-icon"><FaMapMarkerAlt /></span>
                <div>
                  <strong>Address</strong>
                  <span>Igando New Town, Lanre Bus Stop</span>
                  <span>Lagos, Nigeria</span>
                </div>
              </div>
              <div className="contact-detail-item">
                <span className="contact-icon"><FaPhone /></span>
                <div>
                  <strong>Phone</strong>
                  <a href="tel:+2348121236382">08121236382</a>
                </div>
              </div>
              <div className="contact-detail-item">
                <span className="contact-icon"><FaEnvelope /></span>
                <div>
                  <strong>Email</strong>
                  <a href="mailto:continuouslifechurch@gmail.com">continuouslifechurch@gmail.com</a>
                </div>
              </div>
              <div className="contact-detail-item">
                <span className="contact-icon"><FaClock /></span>
                <div>
                  <strong>Service Time</strong>
                  <span>Every Sunday at 9:00 AM</span>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <a href="https://www.instagram.com/continuouslifechurch_/" target="_blank" rel="noreferrer" className="social-btn">
                <FaInstagram size={20} />
                @continuouslifechurch_
              </a>
              <a href="https://wa.me/+2348121236382" target="_blank" rel="noreferrer" className="social-btn whatsapp">
                <FaWhatsapp size={20} />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="form-success">
                <span className="success-icon">✅</span>
                <h3>Message Sent!</h3>
                <p>Your message has been opened in WhatsApp. Just hit send and we'll get back to you as soon as possible. God bless you.</p>
                <button className="btn-primary" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', message: '' }); }} style={{marginTop: '24px'}}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h3>Send Us a Message</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input id="name" name="name" type="text" placeholder="Your name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input id="email" name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number (optional)</label>
                  <input id="phone" name="phone" type="tel" placeholder="+234 000 000 0000" value={form.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={5} placeholder="How can we help you?" value={form.message} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn-primary" style={{width: '100%', justifyContent: 'center'}}>
                  Send Message via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
