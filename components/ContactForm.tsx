"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const REQUIRED_FIELDS = [
  { name: "name", label: "Name" },
  { name: "phone", label: "Phone number" },
  { name: "vehicle", label: "Vehicle or equipment" },
] as const;

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        },
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

export default function ContactForm() {
  const router = useRouter();
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReady, setTurnstileReady] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const resetTurnstile = useCallback(() => {
    setTurnstileToken("");
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }, []);

  const renderTurnstile = useCallback(() => {
    if (!TURNSTILE_SITE_KEY || !widgetRef.current || !window.turnstile) return;
    if (widgetIdRef.current) return;

    widgetIdRef.current = window.turnstile.render(widgetRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: "dark",
      callback: (token) => setTurnstileToken(token),
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => setTurnstileToken(""),
    });
  }, []);

  useEffect(() => {
    if (turnstileReady) renderTurnstile();
    return () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [turnstileReady, renderTurnstile]);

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

    if (!turnstileToken) {
      setMissingFields([]);
      setSubmitError("Please complete the captcha and try again.");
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
      turnstileToken,
    };

    try {
      const response = await fetch("/api/contact", {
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
      resetTurnstile();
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
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={() => setTurnstileReady(true)}
      />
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
          <div className="turnstile-wrap" aria-label="Captcha">
            <div ref={widgetRef} />
          </div>
          <button className="form-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending…" : "Send message"}
          </button>
        </div>
      </form>
    </>
  );
}
