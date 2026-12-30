
import { useState } from 'react';
import emailjs from '@emailjs/browser';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSending) return;

    setStatus('');
    setIsSending(true);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus(
        'Contact form configuration is unavailable. Please try again later.'
      );
      setIsSending(false);
      return;
    }

    const templateParams = {
      name: formData.name,
      email: formData.email,
      title: formData.subject,
      message: formData.message,
    };

    try {
      await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        publicKey
      );

      setStatus(
        'Message sent successfully! Thank you for contacting me.'
      );

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });

    } catch (error) {
      console.error('EmailJS error:', error);

      setStatus(
        'Message could not be sent. Please try again later.'
      );

    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="section-container">

        <div className="section-heading">

          <span className="section-label">
            GET IN TOUCH
          </span>

          <h2 id="contact-heading">
            Let's Work <span>Together</span>
          </h2>

          <p>
            Have an opportunity, project, or question?
            I would be happy to hear from you.
          </p>

        </div>

        <div className="contact-container">

          <div className="contact-info">

            <h3>Contact Information</h3>

            <p className="contact-description">
              I am interested in software development,
              internships, collaboration, and opportunities
              to develop my technical skills.
            </p>

            <div className="contact-detail">

              <span className="contact-icon" aria-hidden="true">
                ✉
              </span>

              <div>
                <h4>Email</h4>

                <p>
                  <a href="mailto:endursanf@gmail.com">
                    endursanf@gmail.com
                  </a>
                </p>
              </div>

            </div>

            <div className="contact-detail">

              <span className="contact-icon" aria-hidden="true">
                📍
              </span>

              <div>
                <h4>Location</h4>
                <p>Ethiopia</p>
              </div>

            </div>

            <div className="contact-detail">

              <span className="contact-icon" aria-hidden="true">
                💻
              </span>

              <div>
                <h4>Professional Interest</h4>
                <p>Software Development</p>
              </div>

            </div>

            <div className="contact-socials">

              <h4>Find Me Online</h4>

              <a
                href="https://github.com/Endursan-dev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile (opens in a new tab)"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn (opens in a new tab)"
              >
                LinkedIn ↗
              </a>

            </div>

          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            aria-labelledby="contact-form-heading"
          >

            <h3 id="contact-form-heading">
              Send Me a Message
            </h3>

            <label htmlFor="contact-name">
              Your Name
            </label>

            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />

            <label htmlFor="contact-email">
              Your Email
            </label>

            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />

            <label htmlFor="contact-subject">
              Subject
            </label>

            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Enter message subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-message">
              Message
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              disabled={isSending}
              aria-busy={isSending}
            >
              {isSending ? 'Sending...' : 'Send Message ↗'}
            </button>

            {status && (
              <p
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                {status}
              </p>
            )}

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;
