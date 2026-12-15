 "use client";
import React, { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    const form = e.currentTarget;

const formData = new FormData(form);

const templateParams = {
  name: formData.get("name") as string,
  email: formData.get("email") as string,
  phone: formData.get("phone") as string,
  service: formData.get("service") as string,
  message: formData.get("message") as string,
};
    try {
      await emailjs.send(
        "service_h17x3m6",
        "template_tbv6eex",
        templateParams,
        {
          publicKey: "Phb_5-SjrVDfDsofj",
        }
      );

      setStatus("Thank you! Your enquiry has been sent.");
      form.reset();

    } catch (error) {
      console.error("Email error:", error);
      setStatus("Unable to send your enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <span className="eyebrow">GET IN TOUCH</span>
      <h2>How can we help?</h2>

      <label>Name</label>
      <input name="name" placeholder="Your full name" required />

      <label>Email</label>
      <input
        name="email"
        type="email"
        placeholder="Your email address"
        required
      />

      <label>Phone</label>
      <input name="phone" type="tel" placeholder="Your phone number" />

      <label>Service interested in</label>
      <select name="service" defaultValue="" required>
        <option value="" disabled>Select a service</option>
        <option>AMC</option>
        <option>Implementation</option>
        <option>Web Development</option>
        <option>Tally Customization</option>
        <option>Tally Solutions</option>
        <option>Zoho Solutions</option>
        <option>Cloud Services</option>
        <option>Udaan CRM</option>
        <option>HRMS</option>
        <option>SAP Business One</option>
        
      </select>

      <label>Message</label>
      <textarea
        name="message"
        rows={5}
        placeholder="Tell us about your requirements"
        required
      />

      <button type="submit" className="primary-btn" disabled={loading}>
        {loading ? "Sending..." : "Send enquiry"}
      </button>

      {status && <p className="form-note">{status}</p>}
    </form>
  );
}
