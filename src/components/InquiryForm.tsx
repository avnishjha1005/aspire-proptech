"use client";

import { useActionState } from "react";
import { submitInquiry, type InquiryState } from "@/app/actions/contact";

const initialState: InquiryState = {
  success: false,
};

export function InquiryForm() {
  const [state, formAction, isPending] = useActionState(submitInquiry, initialState);

  if (state.success) {
    return (
      <div className="flex flex-col items-center gap-4 py-12" role="status" aria-live="polite">
        <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
          <svg
            className="w-6 h-6 text-gold"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="font-serif text-2xl font-bold text-navy">Thank you!</h3>
        <p className="text-muted text-center">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5 w-full" noValidate>
      {state.message && !state.success && (
        <div
          className="px-4 py-3 bg-red-50 border border-red-200 rounded-sm text-sm text-red-700"
          role="alert"
        >
          {state.message}
        </div>
      )}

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
            autoComplete="name"
            className="px-4 py-3 border border-sand rounded-sm bg-white text-charcoal text-sm focus:border-gold focus:outline-none transition-colors"
            placeholder="Your full name"
            aria-describedby={state.errors?.fullName ? "fullName-error" : undefined}
          />
          {state.errors?.fullName && (
            <span id="fullName-error" className="text-xs text-red-600">
              {state.errors.fullName[0]}
            </span>
          )}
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
            autoComplete="tel"
            className="px-4 py-3 border border-sand rounded-sm bg-white text-charcoal text-sm focus:border-gold focus:outline-none transition-colors"
            placeholder="+91 98765 43210"
            aria-describedby={state.errors?.phone ? "phone-error" : undefined}
          />
          {state.errors?.phone && (
            <span id="phone-error" className="text-xs text-red-600">
              {state.errors.phone[0]}
            </span>
          )}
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
            autoComplete="email"
            className="px-4 py-3 border border-sand rounded-sm bg-white text-charcoal text-sm focus:border-gold focus:outline-none transition-colors"
            placeholder="you@company.com"
            aria-describedby={state.errors?.email ? "email-error" : undefined}
          />
          {state.errors?.email && (
            <span id="email-error" className="text-xs text-red-600">
              {state.errors.email[0]}
            </span>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="company" className="text-sm font-medium text-charcoal">
            Company / Builder Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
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
        disabled={isPending}
        className="px-8 py-4 bg-gold text-navy text-sm font-semibold tracking-wider uppercase rounded-sm hover:bg-gold/90 transition-colors mt-2 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isPending ? (
          <>
            <svg
              className="animate-spin w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Sending...
          </>
        ) : (
          "Send Inquiry"
        )}
      </button>
    </form>
  );
}
