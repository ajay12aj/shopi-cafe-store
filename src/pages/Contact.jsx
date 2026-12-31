
import { useState } from "react";
import {
  ArrowRight,
  Mail,
  MessageCircle,
  Send
} from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Frontend demo: no backend or email service is connected.
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <main className="page-shell contact-page">

      <section className="page-intro contact-intro">
        <span className="eyebrow">WE'RE HERE TO HELP</span>

        <h1>Let's talk coffee.</h1>

        <p>
          Have a question about our products, an order or brewing?
          Send us a message.
        </p>
      </section>

      <section className="contact-layout">

        {/* Contact information */}
        <aside className="contact-sidebar">

          <span className="eyebrow">GET IN TOUCH</span>

          <h2>We'd love to hear from you.</h2>

          <p>
            Whether you're looking for product advice or just want
            to talk about a good brew, we're listening.
          </p>

          <div className="contact-info-item">
            <div className="contact-info-icon">
              <Mail size={21} />
            </div>

            <div>
              <strong>Product enquiries</strong>
              <p>Questions about coffee, tea and equipment.</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">
              <MessageCircle size={21} />
            </div>

            <div>
              <strong>Order assistance</strong>
              <p>Need help understanding an order or product?</p>
            </div>
          </div>

          <div className="contact-sidebar-note">
            <span className="eyebrow">A SMALL REMINDER</span>
            <p>
              A good conversation is always welcome.
              Tell us what's on your mind.
            </p>
          </div>

        </aside>

        {/* Contact form */}
        <div className="contact-form-wrapper">

          <div className="contact-form-heading">
            <h2>Send us a message</h2>
            <p>Fill in the details below.</p>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <div className="form-row">

              <div className="form-field">
                <label htmlFor="contact-name">
                  Your name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  minLength={2}
                  maxLength={60}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">
                  Email address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  maxLength={120}
                  autoComplete="email"
                  required
                />
              </div>

            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">
                Subject
              </label>

              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="What is this regarding?"
                value={form.subject}
                onChange={handleChange}
                minLength={3}
                maxLength={100}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">
                Your message
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                minLength={10}
                maxLength={1000}
                rows={6}
                required
              />

              <span className="field-counter">
                {form.message.length}/1000 characters
              </span>
            </div>

            {submitted && (
              <div className="form-status" role="status">
                <strong>Form submitted successfully.</strong>
                <p>
                  This frontend demo has validated your message.
                  No email was sent because a backend is not connected yet.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="button button--primary contact-submit"
            >
              Send message
              <Send size={17} />
            </button>

          </form>

        </div>

      </section>

      <section className="contact-bottom-note">
        <h2>Good coffee brings people together.</h2>
        <p>Thanks for stopping by.</p>

        <a href="/menu" className="text-link">
          Explore our collection
          <ArrowRight size={17} />
        </a>
      </section>

    </main>
  );
};

export default Contact;
