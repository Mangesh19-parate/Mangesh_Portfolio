import { useEffect, useState } from 'react';
import { Linkedin, MessageSquare, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactWidget() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const targets = ['about', 'expMain', 'projectMain']
      .map((id) => document.getElementById(id))
      .concat(document.querySelector('.skills-edu-slide'))
      .filter(Boolean);
    if (!targets.length) return undefined;

    const active = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) active.add(entry.target);
          else active.delete(entry.target);
        });
        setVisible(active.size > 0);
      },
      { threshold: 0.4 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSend = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Quick note from ${form.name || 'Portfolio Visitor'}`);
    const body = encodeURIComponent(form.message);
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_self');
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', message: '' });
      setOpen(false);
    }, 2500);
  };

  return (
    <div className={`contact-widget${visible ? '' : ' contact-widget--hidden'}`}>
      {open ? (
        <form className="contact-panel" onSubmit={handleSend}>
          <div className="contact-panel__header">
            <p className="contact-panel__title">Say Hi</p>
            <button
              type="button"
              className="contact-panel__close"
              onClick={() => setOpen(false)}
              aria-label="Close quick contact"
            >
              <X size={16} />
            </button>
          </div>
          {sent ? (
            <p style={{ color: 'var(--accent-primary)', fontSize: '0.85rem', fontWeight: 700 }}>
              Mail draft opened!
            </p>
          ) : (
            <>
              <input
                id="widget-name"
                name="name"
                autoComplete="name"
                className="contact-panel__input"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <textarea
                id="widget-message"
                name="message"
                className="contact-panel__input"
                rows={3}
                placeholder="Quick message..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
              <div className="contact-panel__actions">
                <button type="submit" className="contact-panel__send">
                  Send
                </button>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-panel__li"
                >
                  <Linkedin size={13} /> LinkedIn
                </a>
              </div>
            </>
          )}
        </form>
      ) : (
        <button className="sayhi-btn" onClick={() => setOpen(true)}>
          <MessageSquare size={15} className="sayhi-btn__icon" />
          <span>Say Hi</span>
        </button>
      )}
    </div>
  );
}
