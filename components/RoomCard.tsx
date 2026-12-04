import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/lib/rooms";

export function RoomCard({ room, priority = false }: { room: Room; priority?: boolean }) {
  return (
    <article className="group">
      <Link
        href={`/rooms/${room.slug}`}
        className="block"
        aria-label={`View ${room.name}`}
      >
        <div className="relative aspect-square overflow-hidden bg-shell">
          <Image
            src={room.images[0].src}
            alt={room.images[0].alt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="img-zoom object-cover"
          />
          <span className="absolute left-4 top-4 bg-cream/95 px-3 py-1.5 text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-ink">
            {room.view}
          </span>
        </div>
        <div className="border border-t-0 border-line bg-cream p-6 transition-shadow duration-500 group-hover:shadow-[var(--shadow-card)]">
          <p className="text-xs uppercase tracking-[0.2em] text-teal">{room.tagline}</p>
          <h3 className="mt-2 font-display text-2xl text-ink">{room.name}</h3>
          <p className="mt-2 text-sm text-muted">
            {room.sleeps} · {room.floor}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-ink underline decoration-gold-deep decoration-2 underline-offset-8 group-hover:decoration-ink">
            Discover room
          </span>
        </div>
      </Link>
    </article>
  );
}
