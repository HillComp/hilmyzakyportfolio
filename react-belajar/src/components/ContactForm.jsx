import { useState } from 'react';

function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle, submitting, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.target);
    const data = new URLSearchParams(formData);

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
    } catch (error) {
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
          <label htmlFor="name">Nama Lengkap</label>
          <input type="text" id="name" name="name" required placeholder="Siapa nama lo?" />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required placeholder="email@contoh.com" />
        </div>

        <div className="form-group">
          <label htmlFor="message">Pesan / Project</label>
          <textarea id="message" name="message" rows="5" required placeholder="Ceritain project atau ide lo di sini..."></textarea>
        </div>

        <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Mengirim..." : "Kirim Pesan 🚀"}
        </button>

        {status === "success" && (
          <p className="form-alert success">Pesan lo udah masuk! Gua bakal bales secepatnya.</p>
        )}
        {status === "error" && (
          <p className="form-alert error">Waduh, ada error. Coba lagi atau hubungi WA gua aja.</p>
        )}
      </form>
    </div>
  );
}

export default ContactForm;