import { useState } from 'react';
import { Mail, MapPin, Send, AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react';
import { personalInfo, contactConfig } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const isFormspreeConfigured = Boolean(contactConfig.formspreeEndpoint);

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Full Name is required.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email Address is required.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Subject is required.';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Message cannot be empty.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }

    if (!isFormspreeConfigured) {
      setStatus({
        type: 'fallback',
        message:
          'Formspree endpoint is not configured yet. Your message passed validation — use the direct email button below to send via your email client.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(contactConfig.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.',
        });
        setFormData(INITIAL_FORM);
      } else {
        setStatus({
          type: 'error',
          message:
            'Unable to send message through the form service right now. Please email directly instead.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while submitting the form. Please try emailing directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">08 / Get In Touch</span>
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="section-subtitle">
            Have an opportunity, project idea, or just want to connect? Feel free to send me a
            message.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <div className="contact-item">
              <div className="contact-item-icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <div>
                <div className="contact-item-label">Email</div>
                <a href={`mailto:${personalInfo.email}`} className="contact-item-value">
                  {personalInfo.email}
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item-icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <div>
                <div className="contact-item-label">Location</div>
                <div className="contact-item-value">{personalInfo.location}</div>
              </div>
            </div>

            {!isFormspreeConfigured && (
              <div className="form-config-notice" role="note">
                <strong>Form Service Configuration Required:</strong> To enable direct web form
                delivery via Formspree, set <code>VITE_FORMSPREE_ENDPOINT</code> in your{' '}
                <code>.env</code> file (or update <code>contactConfig.formspreeEndpoint</code> in{' '}
                <code>src/data/portfolioData.js</code>). Until configured, you can validate your
                message here and send it directly via email.
              </div>
            )}

            <a
              href={`mailto:${personalInfo.email}`}
              className="btn btn-secondary"
              style={{ width: '100%' }}
            >
              <Mail size={17} aria-hidden="true" />
              <span>Email Directly</span>
            </a>
          </div>

          <div className="contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className={`form-input ${errors.name ? 'has-error' : ''}`}
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <span id="error-name" className="form-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.name}</span>
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <span id="error-email" className="form-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.email}</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className={`form-input ${errors.subject ? 'has-error' : ''}`}
                  placeholder="Internship opportunity, project collaboration..."
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && (
                  <span id="error-subject" className="form-error" role="alert">
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <span id="error-message" className="form-error" role="alert">
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.message}</span>
                  </span>
                )}
              </div>

              {status.type !== 'idle' && (
                <div className={`form-feedback ${status.type}`} role="status">
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                  ) : (
                    <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span>{status.message}</span>
                    {status.type === 'fallback' && (
                      <a href={buildMailtoHref()} className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                        <ExternalLink size={15} aria-hidden="true" />
                        <span>Open Email Client with Message</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <Send size={17} aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
