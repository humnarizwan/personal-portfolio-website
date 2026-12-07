
import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [message, setMessage] = useState('');
  const [emailError, setEmailError] = useState('');

  const allowedDomains = [
    'gmail.com',
    'outlook.com',
    'hotmail.com',
    'yahoo.com',
    'icloud.com',
    'live.com',
    'proton.me',
    'protonmail.com'
  ];

  function validateEmail(email) {
    const emailPattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailPattern.test(email)) {
      return false;
    }

    const parts = email.split('@');

    if (parts.length !== 2) {
      return false;
    }

    const username = parts[0];
    const domain = parts[1];

    if (!username || !allowedDomains.includes(domain)) {
      return false;
    }

    return true;
  }

  function handleEmailChange(e) {
    const email = e.target.value.trim().toLowerCase();

    if (email === '') {
      setEmailError('');
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email provider address!');
    } else {
      setEmailError('');
    }

    setMessage('');
  }

  function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const email = form.elements.email.value.trim().toLowerCase();

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email provider address!');
      setMessage('');
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setEmailError('');
    setMessage('Your message has been submitted successfully!');
    form.reset();
  }

  return (
    <section id="contact" className="contact">

      <div className="contact-heading">
        <span>GET IN TOUCH</span>
        <h2>Contact <span>Me</span></h2>
        <p>Have a project or an idea? Let's connect!</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Let's Talk!</h3>
          <p>
            I would love to hear from you.
            Feel free to reach out for collaboration
            or any questions.
          </p>

          <div className="contact-detail">
            <span>✉</span>
            <div>
              <h4>Email</h4>
              <p>humnariz215@gmail.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>⌖</span>
            <div>
              <h4>Location</h4>
              <p>Pakistan</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>✦</span>
            <div>
              <h4>Availability</h4>
              <p>Open to opportunities</p>
            </div>
          </div>
        </div>

        <div className="contact-form-box">

          <form onSubmit={handleSubmit} noValidate>

            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
            />

            <label>Your Email</label>
            <input
              type="text"
              name="email"
              placeholder="Enter your email"
              required
              onChange={handleEmailChange}
            />

            {emailError && (
              <p className="email-error">{emailError}</p>
            )}

            <label>Your Message</label>
            <textarea
              name="message"
              placeholder="Write your message..."
              required
            ></textarea>

            <button type="submit">
              Send Message →
            </button>

          </form>

          {message && (
            <p className="success-message">{message}</p>
          )}

        </div>
      </div>
    </section>
  );
}

export default Contact;
