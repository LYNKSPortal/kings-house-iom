"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full border border-line bg-cream px-4 py-3.5 text-[0.9375rem] text-ink placeholder:text-muted/70 transition-colors focus:border-teal focus:outline-none";

const dateField = `${field} min-w-0 max-w-full appearance-none`;

const label = "mb-1.5 block text-sm font-medium text-ink";

export interface BookingDefaults {
  checkin?: string;
  checkout?: string;
  room?: string;
  adults?: string;
  children?: string;
}

export function BookingForm({
  rooms,
  defaults = {},
}: {
  rooms: { slug: string; name: string }[];
  defaults?: BookingDefaults;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error ?? "Something went wrong. Please try again or call us directly.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setError("Could not send your request. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-gold-deep/40 bg-sand p-8 text-center">
        <h3 className="font-display text-2xl text-ink">Thank you</h3>
        <p className="mt-3 text-body">
          Your booking request has been sent. We will check availability and
          confirm your stay by email as soon as possible.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium uppercase tracking-[0.16em] text-ink underline decoration-gold-deep decoration-2 underline-offset-8"
        >
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {/* Honeypot, hidden from humans, catches bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="checkin" className={label}>
            Check-in <span aria-hidden className="text-gold-deep">*</span>
          </label>
          <input id="checkin" name="checkin" type="date" required defaultValue={defaults.checkin} className={dateField} />
        </div>
        <div>
          <label htmlFor="checkout" className={label}>
            Check-out <span aria-hidden className="text-gold-deep">*</span>
          </label>
          <input id="checkout" name="checkout" type="date" required defaultValue={defaults.checkout} className={dateField} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="sm:col-span-1">
          <label htmlFor="room" className={label}>
            Room type
          </label>
          <select id="room" name="room" className={field} defaultValue={defaults.room ?? ""}>
            <option value="">No preference</option>
            {rooms.map((r) => (
              <option key={r.slug} value={r.name}>
                {r.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="adults" className={label}>
            Adults <span aria-hidden className="text-gold-deep">*</span>
          </label>
          <select id="adults" name="adults" required className={field} defaultValue={defaults.adults || "2"}>
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="children" className={label}>
            Children
          </label>
          <select id="children" name="children" className={field} defaultValue={defaults.children || "0"}>
            {[0, 1, 2, 3].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Name <span aria-hidden className="text-gold-deep">*</span>
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email <span aria-hidden className="text-gold-deep">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className={label}>
          Phone
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>

      <div>
        <label htmlFor="notes" className={label}>
          Anything we should know
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          placeholder="Special requests, arrival time, dietary needs"
          className={field}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center bg-ink px-8 py-4 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-cream transition-colors hover:bg-ink-soft disabled:cursor-wait disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Request booking"}
      </button>
      <p className="text-center text-xs text-muted">
        No payment is taken now. We will confirm availability by email.
      </p>
    </form>
  );
}
