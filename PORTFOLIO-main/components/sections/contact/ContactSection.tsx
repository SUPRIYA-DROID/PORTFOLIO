"use client";

import { FormEvent, useMemo, useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { profile } from "@/lib/site-data";

type FormFields = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormFields, string>>;

const initialFields: FormFields = {
  name: "",
  email: "",
  message: "",
};

export function ContactSection() {
  const [fields, setFields] = useState<FormFields>(initialFields);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const emailRegex = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/, []);

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!fields.name.trim()) nextErrors.name = "Name is required.";
    if (!fields.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!emailRegex.test(fields.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!fields.message.trim()) {
      nextErrors.message = "Message is required.";
    } else if (fields.message.trim().length < 10) {
      nextErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(false);

    if (!validate()) return;

    setSubmitted(true);
    setFields(initialFields);
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20" aria-labelledby="contact-title">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <SectionHeader
            eyebrow="Contact"
            title="Contact"
            subtitle="Open to internships and collaborations."
          />
        </SectionReveal>

        <SectionReveal>
          <div className="mx-auto max-w-2xl">
            <div className="rounded-3xl border-2 border-primary-olive/20 bg-card p-8 shadow-xl shadow-primary-olive/5 sm:p-10">
              {/* Email and Location Info Badges */}
              <div className="mb-8 flex flex-wrap items-center justify-center gap-4">
                <div className="flex items-center gap-2.5 rounded-full border-2 border-primary-olive/30 bg-primary-olive/10 px-5 py-2.5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-primary-olive/50 hover:bg-primary-olive/15">
                  <svg className="h-4 w-4 text-primary-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-semibold text-text-primary">{profile.email}</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-full border-2 border-primary-olive/30 bg-primary-olive/10 px-5 py-2.5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-primary-olive/50 hover:bg-primary-olive/15">
                  <svg className="h-4 w-4 text-primary-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm font-semibold text-text-primary">{profile.location}</span>
                </div>
              </div>

              {/* Contact Form */}
              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-bold text-primary-olive">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={fields.name}
                    onChange={(event) => setFields((prev) => ({ ...prev, name: event.target.value }))}
                    className="h-12 w-full rounded-xl border-2 border-border bg-background px-4 text-sm text-text-primary outline-none transition-all duration-300 placeholder:text-text-secondary/60 hover:border-primary-olive/30 focus:border-primary-olive focus:ring-4 focus:ring-primary-olive/20"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name ? (
                    <p id="name-error" className="mt-2 text-xs font-medium text-red-600">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-bold text-primary-olive">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={fields.email}
                    onChange={(event) => setFields((prev) => ({ ...prev, email: event.target.value }))}
                    className="h-12 w-full rounded-xl border-2 border-border bg-background px-4 text-sm text-text-primary outline-none transition-all duration-300 placeholder:text-text-secondary/60 hover:border-primary-olive/30 focus:border-primary-olive focus:ring-4 focus:ring-primary-olive/20"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email ? (
                    <p id="email-error" className="mt-2 text-xs font-medium text-red-600">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-bold text-primary-olive">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Your message..."
                    value={fields.message}
                    onChange={(event) => setFields((prev) => ({ ...prev, message: event.target.value }))}
                    className="w-full rounded-xl border-2 border-border bg-background px-4 py-3 text-sm text-text-primary outline-none transition-all duration-300 placeholder:text-text-secondary/60 hover:border-primary-olive/30 focus:border-primary-olive focus:ring-4 focus:ring-primary-olive/20 resize-none"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message ? (
                    <p id="message-error" className="mt-2 text-xs font-medium text-red-600">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {/* Submit Button */}
                <div className="flex flex-col items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full border-2 border-primary-olive bg-primary-olive px-8 py-3 text-sm font-bold text-white shadow-lg shadow-primary-olive/25 transition-all duration-300 hover:bg-primary-olive/90 hover:shadow-xl hover:shadow-primary-olive/30 hover:-translate-y-0.5"
                  >
                    Send Message
                  </button>

                  {submitted ? (
                    <p className="text-center text-sm font-semibold text-primary-olive" role="status">
                      Thanks for reaching out! I will get back to you soon.
                    </p>
                  ) : null}
                </div>
              </form>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
