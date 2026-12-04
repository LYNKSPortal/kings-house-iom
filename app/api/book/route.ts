import { NextResponse } from "next/server";
import { Resend } from "resend";
import { bookableRooms } from "@/lib/booking";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MAX = { name: 120, email: 200, phone: 40, notes: 3000 };
const VALID_ROOMS = new Set(bookableRooms.map((r) => r.name));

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
  const phone = str(body.phone);
  const checkin = str(body.checkin);
  const checkout = str(body.checkout);
  const room = str(body.room);
  const adults = str(body.adults);
  const children = str(body.children);
  const notes = str(body.notes);
  const honeypot = str(body.website);

  // Honeypot: bots fill the hidden field, pretend success without sending.
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (!name || !email || !checkin || !checkout || !adults) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  if (name.length > MAX.name || email.length > MAX.email || phone.length > MAX.phone || notes.length > MAX.notes) {
    return NextResponse.json({ error: "One of the fields is too long." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!DATE_RE.test(checkin) || !DATE_RE.test(checkout) || checkout <= checkin) {
    return NextResponse.json({ error: "Please choose a valid check-in and check-out date." }, { status: 400 });
  }
  if (room && !VALID_ROOMS.has(room)) {
    return NextResponse.json({ error: "Please choose a valid room type." }, { status: 400 });
  }
  if (!/^[1-4]$/.test(adults) || (children && !/^[0-3]$/.test(children))) {
    return NextResponse.json({ error: "Please check the number of guests." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured");
    return NextResponse.json(
      { error: "Online booking is temporarily unavailable. Please call or email us directly." },
      { status: 503 },
    );
  }

  const escape = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const rows: [string, string][] = [
    ["Check-in", checkin],
    ["Check-out", checkout],
    ["Room", room || "No preference"],
    ["Adults", adults],
    ["Children", children || "0"],
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "Not provided"],
  ];

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: process.env.CONTACT_FROM ?? "Kings' House Website <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? "bookings@kingshouse.im"],
      replyTo: email,
      subject: `Booking request: ${checkin} to ${checkout}, ${name}`,
      text:
        rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
        (notes ? `\n\nNotes:\n${notes}` : ""),
      html: `
        <h2>New booking request from kingshouse.im</h2>
        <table cellpadding="6" style="border-collapse:collapse">
          ${rows.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escape(v)}</td></tr>`).join("")}
        </table>
        ${notes ? `<p><strong>Notes:</strong></p><p>${escape(notes).replace(/\n/g, "<br/>")}</p>` : ""}
      `,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to send booking email", err);
    return NextResponse.json(
      { error: "Your request could not be sent. Please try again or email bookings@kingshouse.im directly." },
      { status: 502 },
    );
  }
}
