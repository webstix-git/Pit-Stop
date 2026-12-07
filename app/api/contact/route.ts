import { NextResponse } from "next/server";

const FORM_SUBMIT_URL =
  process.env.NEXT_PUBLIC_FORM_SUBMIT_URL ||
  "https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/form-submit/8de1f1dd-647e-4856-95aa-3a7272cfa468";

type ContactBody = {
  name?: string;
  phone?: string;
  vehicle?: string;
  message?: string;
  turnstileToken?: string;
};

export async function POST(request: Request) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json(
      { success: false, error: "Captcha is not configured." },
      { status: 500 },
    );
  }

  let body: ContactBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request." },
      { status: 400 },
    );
  }

  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const vehicle = String(body.vehicle || "").trim();
  const message = String(body.message || "").trim();
  const turnstileToken = String(body.turnstileToken || "").trim();

  if (!name || !phone || !vehicle) {
    return NextResponse.json(
      { success: false, error: "Please complete the required fields." },
      { status: 400 },
    );
  }

  if (!turnstileToken) {
    return NextResponse.json(
      { success: false, error: "Please complete the captcha and try again." },
      { status: 400 },
    );
  }

  const verifyRes = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret,
        response: turnstileToken,
      }),
    },
  );

  const verifyData = (await verifyRes.json()) as { success?: boolean };
  if (!verifyData.success) {
    return NextResponse.json(
      { success: false, error: "Captcha verification failed. Please try again." },
      { status: 400 },
    );
  }

  const upstream = await fetch(FORM_SUBMIT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      phone,
      vehicle,
      message,
      "cf-turnstile-response": turnstileToken,
      turnstileToken,
    }),
  });

  let data: { success?: boolean; redirect_url?: string; error?: string } = {};
  try {
    data = await upstream.json();
  } catch {
    data = {};
  }

  if (!upstream.ok || data.success === false) {
    return NextResponse.json(
      {
        success: false,
        error:
          data.error ||
          "We couldn't send your message. Please try again or call the shop.",
      },
      { status: upstream.ok ? 400 : upstream.status },
    );
  }

  return NextResponse.json({
    success: true,
    redirect_url: data.redirect_url || "/thank-you",
  });
}
