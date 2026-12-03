"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const recipient = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
    if (!recipient) {
      setStatus("Email isn't configured yet. Add NEXT_PUBLIC_CONTACT_EMAIL to your .env.local file.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const subject = String(formData.get("subject") ?? "Portfolio enquiry");
    const message = String(formData.get("message") ?? "");
    const body = `From: ${name} (${email})\n\n${message}`;

    window.location.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with your message ready to send.");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <h3>Tell me about your project</h3>
        <p>A little detail goes a long way.</p>
      </div>
      <div className="form-row">
        <label>
          Your name
          <input name="name" type="text" placeholder="Name" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
        </label>
      </div>
      <label>
        Subject
        <input name="subject" type="text" placeholder="What would you like to work on?" required />
      </label>
      <label>
        Your message
        <textarea name="message" rows={4} placeholder="Tell me a little about your idea..." required />
      </label>
      <div className="form-submit-row">
        <button className="button button-primary" type="submit">Send message <span aria-hidden="true">→</span></button>
        <p>Looking forward to hearing from you.</p>
      </div>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
