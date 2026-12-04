import Image from "next/image";

export function PageHero({
  title,
  eyebrow,
  image,
  imageAlt,
}: {
  title: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <div className="relative flex min-h-[52svh] items-end overflow-hidden bg-ink md:min-h-[60svh]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-80"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/40"
      />
      <div className="container-site relative pb-14 pt-40 md:pb-20">
        <p className="eyebrow !text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-[length:var(--text-h1)] leading-[1.05] !text-cream">
          {title}
        </h1>
      </div>
    </div>
  );
}
