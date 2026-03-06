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

        <SectionReveal className="mx-auto grid w-full max-w-4xl gap-6 premium-card rounded-3xl p-6 sm:p-8">
          <div id="contact-title" className="text-center">
            <p className="text-sm font-medium text-text-secondary">
              <span className="font-semibold text-text-primary">Email:</span> {profile.email}
            </p>
            <p className="mt-2 text-sm font-medium text-text-secondary">
              <span className="font-semibold text-text-primary">Location:</span> {profile.location}
            </p>
          </div>

          <div>
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-text-primary">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={fields.name}
                  onChange={(event) => setFields((prev) => ({ ...prev, name: event.target.value }))}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-text-primary outline-none transition-all duration-300 placeholder:text-text-secondary focus:border-secondary-olive focus:ring-2 focus:ring-secondary-olive/20"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name ? (
                  <p id="name-error" className="mt-2 text-sm font-medium text-red-600">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-text-primary">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={fields.email}
                  onChange={(event) => setFields((prev) => ({ ...prev, email: event.target.value }))}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-text-primary outline-none transition-all duration-300 placeholder:text-text-secondary focus:border-secondary-olive focus:ring-2 focus:ring-secondary-olive/20"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email ? (
                  <p id="email-error" className="mt-2 text-sm font-medium text-red-600">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-text-primary">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={fields.message}
                  onChange={(event) => setFields((prev) => ({ ...prev, message: event.target.value }))}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-text-primary outline-none transition-all duration-300 placeholder:text-text-secondary focus:border-secondary-olive focus:ring-2 focus:ring-secondary-olive/20"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-2 text-sm font-medium text-red-600">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="inline-flex items-center rounded-full border border-primary-olive bg-white px-6 py-3 text-sm font-semibold text-text-primary transition-all duration-300 hover:bg-primary-olive hover:text-white hover:shadow-lg"
              >
                Send Message
              </button>

              {submitted ? (
                <p className="text-sm font-medium text-secondary-olive" role="status">
                  Thanks for reaching out. I will get back to you soon.
                </p>
              ) : null}
            </form>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
