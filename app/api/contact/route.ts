import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX = { name: 120, email: 200, subject: 200, message: 5000 };

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = str(body.name);
  const email = str(body.email);
  const subject = str(body.subject);
  const message = str(body.message);
  const honeypot = str(body.website);

  // Honeypot: bots fill the hidden field, pretend success without sending.
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  if (name.length > MAX.name || subject.length > MAX.subject || message.length > MAX.message) {
    return NextResponse.json({ error: "One of the fields is too long." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured");
    return NextResponse.json(
      { error: "The contact form is temporarily unavailable. Please call or email us directly." },
      { status: 503 },
    );
  }

  const escape = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: process.env.CONTACT_FROM ?? "Kings' House Website <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? "bookings@kingshouse.im"],
      replyTo: email,
      subject: `Website enquiry: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `
        <h2>New enquiry from kingshouse.im</h2>
        <p><strong>Name:</strong> ${escape(name)}<br/>
        <strong>Email:</strong> ${escape(email)}<br/>
        <strong>Subject:</strong> ${escape(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escape(message).replace(/\n/g, "<br/>")}</p>
      `,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to send contact email", err);
    return NextResponse.json(
      { error: "Your message could not be sent. Please try again or email bookings@kingshouse.im directly." },
      { status: 502 },
    );
  }
}
