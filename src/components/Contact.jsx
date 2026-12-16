import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_self');
    setSent(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored when clipboard API is blocked
    }
  };

  return (
    <section className="footMain" id="contact">
      <div className="foot-header">
        <span className="section-pill">Get In Touch</span>
        <p className="foot-subtitle">
          Open to ML &amp; Data Science internships and 2027 entry-level roles.
        </p>
      </div>

      <div className="foot-body">
        <div className="foot-left-cards">
          <div className="foot-card">
            <span className="foot-card-label">Direct Contact</span>
            <div className="foot-direct-list">
              <a href={`mailto:${PROFILE.email}`} className="foot-direct-item">
                <Mail size={15} />
                <span>{PROFILE.email}</span>
              </a>
              <a href={PROFILE.telHref} className="foot-direct-item">
                <Phone size={15} />
                <span>{PROFILE.phone}</span>
              </a>
              <div className="foot-direct-item">
                <MapPin size={15} />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          <div className="foot-card foot-availability">
            <span className="foot-card-label">2027 Availability</span>
            <p>{PROFILE.availability}</p>
          </div>
        </div>

        <div className="foot-form-block">
          <div className="foot-sticky">
            {sent ? (
              <div style={{ marginTop: 28, color: '#1c1917' }}>
                <p className="sticky-label">Email Draft Opened</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 14 }}>
                  Your mail client was opened to send this note to {PROFILE.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm({ name: '', email: '', message: '' });
                    setSent(false);
                  }}
                  style={{
                    background: '#1c1917',
                    color: '#fef3c7',
                    border: 'none',
                    borderRadius: 999,
                    padding: '9px 18px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Write another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="sticky-inner">
                  <span className="sticky-label">Say Hello</span>
                  <input
                    id="contact-name"
                    className="sticky-input"
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                  <input
                    id="contact-email"
                    className="sticky-input"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                  <textarea
                    id="contact-message"
                    className="sticky-input sticky-textarea"
                    name="message"
                    placeholder="What's on your mind?"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="sticky-send" aria-label="Send message">
                  <Send size={17} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="foot-cta-bar">
        <span className="foot-cta-text">LET&apos;S DO THIS</span>
        <div className="foot-cta-links">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="foot-cta-btn"
          >
            <Linkedin size={14} />
            <span>LinkedIn</span>
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="foot-cta-btn"
          >
            <Github size={14} />
            <span>GitHub</span>
          </a>
          <a href={PROFILE.telHref} className="foot-cta-btn">
            <Phone size={14} />
            <span>Call</span>
          </a>
          <a href={`mailto:${PROFILE.email}`} className="foot-cta-btn foot-cta-email">
            <Mail size={14} />
            <span>Send Email</span>
          </a>
          <button
            type="button"
            className="foot-cta-copy-btn"
            onClick={handleCopy}
            aria-label="Copy email address"
            title="Copy email"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied && <span className="copy-toast">Copied!</span>}
          </button>
        </div>
      </div>
    </section>
  );
}
