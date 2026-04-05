"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [showNote, setShowNote] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const text =
      `Hello Siraj Jewellers,\n\nName: ${name}\nPhone: ${phone}\n\n${message}`;
    setShowNote(true);
    const url = `https://wa.me/919010776073?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label className="form-field">
        <span>Name</span>
        <input type="text" name="name" required autoComplete="name" placeholder="Your name" />
      </label>
      <label className="form-field">
        <span>Phone</span>
        <input type="tel" name="phone" required autoComplete="tel" placeholder="Your phone number" />
      </label>
      <label className="form-field">
        <span>Message</span>
        <textarea name="message" rows={5} required placeholder="How can we help you?" />
      </label>
      <button type="submit" className="btn btn-primary">
        Submit Enquiry
      </button>
      {showNote && (
        <p className="form-note">
          Thank you. For a quicker response, you may also message us on WhatsApp.
        </p>
      )}
    </form>
  );
}
