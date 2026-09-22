import "./Contact.css";
import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      alert("Please fill all the fields.");
      return;
    }

    alert(
      "Thank you for contacting TravelHub. Your message has been recorded for this frontend demo."
    );

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  return (
    <div className="contact-page">
      <div className="contact-header">
        <span>CONTACT TRAVELHUB</span>
        <h1>How Can We Help?</h1>
        <p>
          Have a question about destinations, packages or agencies?
          Send us a message.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <div className="contact-info-card">
            <div className="contact-icon">
              <Mail size={20} />
            </div>
            <div>
              <strong>Email</strong>
              <span>support@travelhub.demo</span>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">
              <Phone size={20} />
            </div>
            <div>
              <strong>Phone</strong>
              <span>+91 90000 00000</span>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">
              <MapPin size={20} />
            </div>
            <div>
              <strong>Location</strong>
              <span>Chennai, Tamil Nadu</span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send a Message</h2>

          <div className="contact-form-row">
            <div>
              <label>Name</label>
              <input
                name="name"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Email</label>
              <input
                name="email"
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <label>Subject</label>
          <input
            name="subject"
            type="text"
            placeholder="How can we help?"
            value={form.subject}
            onChange={handleChange}
          />

          <label>Message</label>
          <textarea
            name="message"
            rows="6"
            placeholder="Write your message..."
            value={form.message}
            onChange={handleChange}
          />

          <button type="submit">
            <Send size={16} />
            Send Message
          </button>

          <small>
            This is a frontend-only demo, so no real email is sent.
          </small>
        </form>
      </div>
    </div>
  );
}

export default Contact;
