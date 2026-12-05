"use client";

import { type FormEvent, useEffect, useState } from "react";

const enquiriesEnabled = process.env.NEXT_PUBLIC_NETLIFY_FORMS === "true";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [topic, setTopic] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("topic") === "assessment") {
      setTopic("Technology Assessment");
    }
  }, []);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (!enquiriesEnabled) {
      setStatus("Preview only. No enquiry was sent.");
      return;
    }

    const form = event.currentTarget;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, name) => body.append(name, String(value)));
    setSending(true);
    setStatus("Sending your enquiry…");
    try {
      const response = await fetch("/netlify-forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body
      });
      if (!response.ok) throw new Error("Enquiry submission failed");
      form.reset();
      setTopic("");
      setStatus("Thanks. Your enquiry has been sent.");
    } catch {
      setStatus("We couldn’t send your enquiry. Please try again or email info@lumaveris.com.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="home-contact-form" name="enquiry" method={enquiriesEnabled ? "POST" : undefined} action={enquiriesEnabled ? "/netlify-forms.html" : undefined} onSubmit={submitEnquiry}>
      <input type="hidden" name="form-name" value="enquiry" />
      <div hidden><label>Leave this field empty<input name="bot-field" autoComplete="off" tabIndex={-1} /></label></div>
      {!enquiriesEnabled && <p>This preview doesn’t send enquiries.</p>}
      <label>Full Name<input name="name" autoComplete="name" maxLength={100} required /></label>
      <label>Email Address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <label>What are you interested in?
        <select name="topic" value={topic} onChange={event => setTopic(event.target.value)}>
          <option value="">Select a topic (optional)</option>
          <option value="Technology Assessment">Technology Assessment</option>
          <option value="Other consulting enquiry">Other consulting enquiry</option>
        </select>
      </label>
      <label>Your Message<textarea name="message" rows={4} maxLength={4000} required /></label>
      <button className="home-button" type="submit" disabled={sending || !enquiriesEnabled}>Send Message</button>
      <div role="status" aria-atomic="true">{status && <p>{status}</p>}</div>
    </form>
  );
}
