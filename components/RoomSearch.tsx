"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { BookableRoom } from "@/lib/booking";

const field =
  "w-full min-w-0 max-w-full border border-line bg-cream px-4 py-3 text-[0.9375rem] text-ink transition-colors focus:border-teal focus:outline-none";

const dateField = `${field} appearance-none`;

const label = "mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ink";

export function RoomSearch({ rooms }: { rooms: BookableRoom[] }) {
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [roomType, setRoomType] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");


  const query = () => {
    const p = new URLSearchParams();
    if (checkin) p.set("checkin", checkin);
    if (checkout) p.set("checkout", checkout);
    if (adults !== "2") p.set("adults", adults);
    if (children !== "0") p.set("children", children);
    const s = p.toString();
    return s ? `&${s}` : "";
  };

  const filtered = roomType ? rooms.filter((r) => r.slug === roomType) : rooms;

  return (
    <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
      {/* Check availability sidebar */}
      <aside className="lg:sticky lg:top-64 lg:self-start">
        <div className="border border-line bg-sand p-6">
          <h2 className="font-display text-xl text-ink">Check availability</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="as-checkin" className={label}>Check in</label>
              <input
                id="as-checkin"
                type="date"
                value={checkin}
                onChange={(e) => setCheckin(e.target.value)}
                className={dateField}
              />
            </div>
            <div>
              <label htmlFor="as-checkout" className={label}>Check out</label>
              <input
                id="as-checkout"
                type="date"
                value={checkout}
                onChange={(e) => setCheckout(e.target.value)}
                className={dateField}
              />
            </div>
            <div>
              <label htmlFor="as-room" className={label}>Room</label>
              <select
                id="as-room"
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className={field}
              >
                <option value="">All rooms</option>
                {rooms.map((r) => (
                  <option key={r.slug} value={r.slug}>{r.name}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="as-adults" className={label}>Adults</label>
                <select
                  id="as-adults"
                  value={adults}
                  onChange={(e) => setAdults(e.target.value)}
                  className={field}
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="as-children" className={label}>Children</label>
                <select
                  id="as-children"
                  value={children}
                  onChange={(e) => setChildren(e.target.value)}
                  className={field}
                >
                  {[0, 1, 2, 3].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-muted">
            Pick a room below and we will confirm availability for your dates by
            email.
          </p>
        </div>
      </aside>

      {/* Room results */}
      <div className="space-y-8">
        {filtered.map((r) => (
          <article
            key={r.slug}
            className="grid overflow-hidden border border-line bg-cream sm:grid-cols-[420px_1fr]"
          >
            <div className="relative aspect-square sm:aspect-auto sm:h-full">
              <Image
                src={r.image}
                alt={r.imageAlt}
                fill
                sizes="(min-width: 640px) 420px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col p-6 md:p-7">
              <h3 className="font-display text-2xl leading-tight text-ink md:text-[1.75rem]">{r.name}</h3>
              <dl className="mt-4 grid grid-cols-2 border border-line sm:grid-cols-4">
                <div className="border-b border-r border-line flex items-center justify-center px-3 py-2.5 text-center sm:border-b-0">
                  <dt className="sr-only">Size</dt>
                  <dd className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-ink">{r.size}</dd>
                </div>
                <div className="border-b border-line flex items-center justify-center px-3 py-2.5 text-center sm:border-b-0 sm:border-r">
                  <dt className="sr-only">Occupancy</dt>
                  <dd className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-ink">Sleeps {r.sleeps}</dd>
                </div>
                <div className="border-r border-line flex items-center justify-center px-3 py-2.5 text-center">
                  <dt className="sr-only">Beds</dt>
                  <dd className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-ink">{r.beds}</dd>
                </div>
                <div className="flex items-center justify-center px-3 py-2.5 text-center">
                  <dt className="sr-only">Bathroom</dt>
                  <dd className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-ink">{r.bathroom}</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-body">{r.description}</p>

              <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-1.5 border-t border-line pt-4 text-sm text-body sm:grid-cols-2">
                {r.facilities.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold-deep" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={`/book/request?room=${r.slug}${query()}`}
                    className="inline-flex items-center justify-center bg-ink px-6 py-3 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-cream transition-colors hover:bg-ink-soft"
                  >
                    Book this room
                  </Link>
                  <Link
                    href={`/rooms/${r.roomSlug}`}
                    className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-ink underline decoration-gold-deep decoration-2 underline-offset-8 hover:decoration-ink"
                  >
                    View this room
                  </Link>
                </div>
                <p className="leading-none">
                  <span className="mr-2 text-[0.625rem] font-medium uppercase tracking-[0.2em] text-muted">From</span>
                  <span className="font-display text-2xl font-medium text-ink">£{r.price}</span>
                  <span className="ml-1.5 text-xs uppercase tracking-[0.14em] text-muted">/ night</span>
                </p>
              </div>
            </div>
          </article>
        ))}
        {filtered.length === 0 && (
          <p className="border border-line bg-sand p-8 text-center text-muted">
            No rooms match your selection. Please choose a different room type.
          </p>
        )}
      </div>
    </div>
  );
}
