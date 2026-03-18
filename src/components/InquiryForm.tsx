"use client";

import { useState } from "react";

export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // In production, submit to API endpoint / email service
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 py-12">
        <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
          <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl font-bold text-navy">Thank you!</h3>
        <p className="text-muted text-center">
          We&apos;ve received your inquiry and will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="fullName" className="text-sm font-medium text-charcoal">
            Full Name <span className="text-gold">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            className="px-4 py-3 border border-sand rounded-sm bg-white text-charcoal text-sm focus:border-gold focus:outline-none transition-colors"
            placeholder="Your full name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-sm font-medium text-charcoal">
            Phone Number <span className="text-gold">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="px-4 py-3 border border-sand rounded-sm bg-white text-charcoal text-sm focus:border-gold focus:outline-none transition-colors"
            placeholder="+91 98765 43210"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-charcoal">
            Email Address <span className="text-gold">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="px-4 py-3 border border-sand rounded-sm bg-white text-charcoal text-sm focus:border-gold focus:outline-none transition-colors"
            placeholder="you@company.com"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="company" className="text-sm font-medium text-charcoal">
            Company / Builder Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="px-4 py-3 border border-sand rounded-sm bg-white text-charcoal text-sm focus:border-gold focus:outline-none transition-colors"
            placeholder="Your company name"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="projectType" className="text-sm font-medium text-charcoal">
          Project Type
        </label>
        <select
          id="projectType"
          name="projectType"
          className="px-4 py-3 border border-sand rounded-sm bg-white text-charcoal text-sm focus:border-gold focus:outline-none transition-colors"
        >
          <option value="">Select project type</option>
          <option value="residential">Residential Apartment</option>
          <option value="villa">Villa Project</option>
          <option value="plotted">Plotted Development</option>
          <option value="commercial">Commercial</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium text-charcoal">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="px-4 py-3 border border-sand rounded-sm bg-white text-charcoal text-sm focus:border-gold focus:outline-none transition-colors resize-none"
          placeholder="Tell us about your project..."
        />
      </div>
      <button
        type="submit"
        className="px-8 py-4 bg-gold text-navy text-sm font-semibold tracking-wider uppercase rounded-sm hover:bg-gold/90 transition-colors mt-2"
      >
        Send Inquiry
      </button>
    </form>
  );
}
