import { useState } from 'react';

function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle, submitting, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.target);
    const data = new URLSearchParams(formData);
    data.append("form-name", "contact"); // Wajib buat Netlify Forms

    // Simulasi kalau lagi dites di localhost
    if (window.location.hostname === "localhost") {
      setTimeout(() => {
        setStatus("success");
        e.target.reset();
      }, 1000);
      return;
    }

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: data.toString(),
      });

      if (response.ok) {
        setStatus("success");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="contact-form-container">
      <form name="contact" onSubmit={handleSubmit} className="contact-form">
        {/* Honeypot anti-bot */}
        <p className="hidden" style={{ display: 'none' }}>
          <label>Jangan diisi kalau lo bukan bot: <input name="bot-field" /></label>
        </p>

        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input id="name" name="name" type="text" placeholder="What's your name?" required />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" placeholder="email@example.com" required />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message / Project Details</label>
          <textarea id="message" name="message" placeholder="Tell me about your project or idea..." required></textarea>
        </div>

        <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Mengirim..." : "Send Message"}
        </button>

        <div aria-live="polite" role="status">
          {status === "success" && <p className="form-alert success">Your message has been sent! I'll get back to you soon.</p>}
          {status === "error" && <p className="form-alert error" role="alert">Oops, something went wrong. Please try again or contact me via WhatsApp.</p>}
        </div>
      </form>
    </div>
  );
}

export default ContactForm;