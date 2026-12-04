import { ButtonLink } from "@/components/Button";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-cream pt-20">
      <div className="container-site py-24 text-center">
        <p className="eyebrow justify-center">Page not found</p>
        <h1 className="mx-auto mt-4 max-w-xl font-display text-[length:var(--text-h1)] leading-[1.05]">
          This room doesn&rsquo;t exist
        </h1>
        <p className="mx-auto mt-5 max-w-md text-body">
          The page you&rsquo;re looking for has moved or never existed, but a
          warm welcome always awaits at Kings&rsquo; House.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <ButtonLink href="/" variant="primary">
            Back to home
          </ButtonLink>
          <ButtonLink href={site.bookingUrl} variant="outline">
            Book a stay
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
