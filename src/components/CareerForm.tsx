"use client";

import { useActionState } from "react";
import { submitApplication, type CareerState } from "@/app/actions/contact";

const initialState: CareerState = {
  success: false,
};

export function CareerForm({ positions }: { positions: string[] }) {
  const [state, formAction, isPending] = useActionState(submitApplication, initialState);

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
        <h3 className="font-serif text-2xl font-bold text-white">
          Application Submitted!
        </h3>
        <p className="text-white/50 text-center max-w-md">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5 w-full max-w-2xl mx-auto" noValidate>
      {state.message && !state.success && (
        <div
          className="px-4 py-3 bg-red-900/30 border border-red-500/30 rounded-sm text-sm text-red-300"
          role="alert"
        >
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="career-fullName" className="text-sm font-medium text-white/70">
            Full Name <span className="text-gold">*</span>
          </label>
          <input
            id="career-fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            className="px-4 py-3 border border-white/10 rounded-sm bg-white/5 text-white text-sm focus:border-gold focus:outline-none transition-colors placeholder:text-white/20"
            placeholder="Your full name"
            aria-describedby={state.errors?.fullName ? "career-fullName-error" : undefined}
          />
          {state.errors?.fullName && (
            <span id="career-fullName-error" className="text-xs text-red-400">
              {state.errors.fullName[0]}
            </span>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="career-email" className="text-sm font-medium text-white/70">
            Email Address <span className="text-gold">*</span>
          </label>
          <input
            id="career-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="px-4 py-3 border border-white/10 rounded-sm bg-white/5 text-white text-sm focus:border-gold focus:outline-none transition-colors placeholder:text-white/20"
            placeholder="you@email.com"
            aria-describedby={state.errors?.email ? "career-email-error" : undefined}
          />
          {state.errors?.email && (
            <span id="career-email-error" className="text-xs text-red-400">
              {state.errors.email[0]}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="career-phone" className="text-sm font-medium text-white/70">
            Phone Number <span className="text-gold">*</span>
          </label>
          <input
            id="career-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className="px-4 py-3 border border-white/10 rounded-sm bg-white/5 text-white text-sm focus:border-gold focus:outline-none transition-colors placeholder:text-white/20"
            placeholder="+91 98765 43210"
            aria-describedby={state.errors?.phone ? "career-phone-error" : undefined}
          />
          {state.errors?.phone && (
            <span id="career-phone-error" className="text-xs text-red-400">
              {state.errors.phone[0]}
            </span>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="career-position" className="text-sm font-medium text-white/70">
            Position <span className="text-gold">*</span>
          </label>
          <select
            id="career-position"
            name="position"
            required
            className="px-4 py-3 border border-white/10 rounded-sm bg-white/5 text-white text-sm focus:border-gold focus:outline-none transition-colors"
            aria-describedby={state.errors?.position ? "career-position-error" : undefined}
          >
            <option value="" className="bg-navy">Select a position</option>
            {positions.map((pos) => (
              <option key={pos} value={pos} className="bg-navy">
                {pos}
              </option>
            ))}
            <option value="General Application" className="bg-navy">
              General Application
            </option>
          </select>
          {state.errors?.position && (
            <span id="career-position-error" className="text-xs text-red-400">
              {state.errors.position[0]}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="career-linkedIn" className="text-sm font-medium text-white/70">
          LinkedIn Profile
        </label>
        <input
          id="career-linkedIn"
          name="linkedIn"
          type="url"
          autoComplete="url"
          className="px-4 py-3 border border-white/10 rounded-sm bg-white/5 text-white text-sm focus:border-gold focus:outline-none transition-colors placeholder:text-white/20"
          placeholder="https://linkedin.com/in/your-profile"
          aria-describedby={state.errors?.linkedIn ? "career-linkedIn-error" : undefined}
        />
        {state.errors?.linkedIn && (
          <span id="career-linkedIn-error" className="text-xs text-red-400">
            {state.errors.linkedIn[0]}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="career-coverLetter" className="text-sm font-medium text-white/70">
          Why are you a great fit?
        </label>
        <textarea
          id="career-coverLetter"
          name="coverLetter"
          rows={5}
          className="px-4 py-3 border border-white/10 rounded-sm bg-white/5 text-white text-sm focus:border-gold focus:outline-none transition-colors resize-none placeholder:text-white/20"
          placeholder="Tell us about your experience and why you'd thrive at Aspire..."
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
            Submitting...
          </>
        ) : (
          "Submit Application"
        )}
      </button>
    </form>
  );
}
