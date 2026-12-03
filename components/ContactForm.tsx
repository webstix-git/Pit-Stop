"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

const FORM_SUBMIT_URL =
  process.env.NEXT_PUBLIC_FORM_SUBMIT_URL ||
  "https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/form-submit/8de1f1dd-647e-4856-95aa-3a7272cfa468";

const REQUIRED_FIELDS = [
  { name: "name", label: "Name" },
  { name: "phone", label: "Phone number" },
  { name: "vehicle", label: "Vehicle or equipment" },
] as const;

export default function ContactForm() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitted(true);
    setSubmitError(null);

    const missing = REQUIRED_FIELDS.filter(({ name }) => {
      const el = form.elements.namedItem(name);
      if (
        !(
          el instanceof HTMLInputElement ||
          el instanceof HTMLSelectElement ||
          el instanceof HTMLTextAreaElement
        )
      ) {
        return false;
      }
      return !el.checkValidity();
    }).map(({ label }) => label);

    if (missing.length > 0 || !form.checkValidity()) {
      setMissingFields(missing);
      return;
    }

    setMissingFields([]);
    setIsSubmitting(true);

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      vehicle: String(formData.get("vehicle") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    try {
      const response = await fetch(FORM_SUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      let data: { success?: boolean; redirect_url?: string; error?: string } = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok || data.success === false) {
        throw new Error(
          data.error || "We couldn't send your message. Please try again or call the shop.",
        );
      }

      router.push(data.redirect_url || "/thank-you");
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "We couldn't send your message. Please try again or call the shop.",
      );
      setIsSubmitting(false);
    }
  };

  const errorMessage =
    missingFields.length > 0
      ? `Please complete the required fields so we can get back to you: ${missingFields.join(", ")}. The message field is optional.`
      : submitError;

  return (
    <form
      className={`contact-form${submitted ? " was-submitted" : ""}`}
      id="contact-form"
      noValidate
      onSubmit={onSubmit}
    >
      <div className="form-fields">
        <h3>Tell us how we can&nbsp;help</h3>
        <p className="form-note">
          Required fields are marked with an asterisk&nbsp;(*).
        </p>
        {errorMessage ? (
          <p className="form-error" role="alert">
            {errorMessage}
          </p>
        ) : null}
        <div className="form-row">
          <label className="field">
            <span className="field-label">
              Name<span className="req">*</span>
            </span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              disabled={isSubmitting}
            />
          </label>
          <label className="field">
            <span className="field-label">
              Phone number<span className="req">*</span>
            </span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              required
              disabled={isSubmitting}
            />
          </label>
        </div>
        <label className="field">
          <span className="field-label">
            Vehicle or equipment<span className="req">*</span>
          </span>
          <select name="vehicle" required disabled={isSubmitting}>
            <option value="">Select an option</option>
            <option>Car, pickup or&nbsp;SUV</option>
            <option>Side-by-side /&nbsp;UTV</option>
            <option>4-wheeler</option>
            <option>Lawnmower</option>
            <option>Other</option>
          </select>
        </label>
        <label className="field">
          <span className="field-label">Service details</span>
          <textarea
            name="message"
            rows={4}
            placeholder="Optional: briefly describe the issue or service you need."
            disabled={isSubmitting}
          ></textarea>
        </label>
        <button className="form-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
