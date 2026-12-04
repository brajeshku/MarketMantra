"use client";

import type { FormEvent } from "react";
import { ArrowRight } from "@/components/icons";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const value = (name: string) => String(formData.get(name) ?? "").trim();
    const message = [
      "New callback request - Market Mantra",
      `Full name: ${value("name")}`,
      `Phone / WhatsApp: ${value("phone")}`,
      `Email address: ${value("email")}`,
      `City: ${value("city") || "Not provided"}`,
      `Interested in: ${value("course") || "Not selected"}`,
    ].join("\n");

    const whatsappUrl = new URL("https://wa.me/919155518117");
    whatsappUrl.searchParams.set("text", message);
    window.location.assign(whatsappUrl.toString());
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Full name
          <input
            name="name"
            placeholder="Your name"
            autoComplete="name"
            required
          />
        </label>
        <label>
          Phone / WhatsApp
          <input
            name="phone"
            type="tel"
            placeholder="+91"
            autoComplete="tel"
            required
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </label>
        <label>
          City
          <input
            name="city"
            placeholder="Your city"
            autoComplete="address-level2"
          />
        </label>
        <label className="form-field--wide">
          Interested in
          <select name="course" defaultValue="">
            <option value="" disabled>
              Select a course
            </option>
            <option>Fundamental &amp; Technical Insights to Build Portfolio</option>
            <option>Complete Guide to Stock Market</option>
            <option>Advanced Equity, Commodity &amp; Forex</option>
            <option>All three courses</option>
          </select>
        </label>
      </div>
      <Button type="submit" size="lg" className="form-submit">
        Request a call back <ArrowRight size={16} />
      </Button>
      <p className="form-note">
        Opens WhatsApp with your details filled in. Review and send the message there.
      </p>
    </form>
  );
}
