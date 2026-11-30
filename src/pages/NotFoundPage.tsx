import { ArrowLeft } from 'lucide-react';
import { AppLink } from '../lib/router';
import { Section12Footer } from '../components/sections/Section12Footer';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[100svh] flex-col justify-between bg-[var(--color-ivory)] pt-32">
      <div className="atelier-container flex flex-1 flex-col items-start justify-center py-20">
        <span className="atelier-label text-[var(--color-mushroom)]">404 · Unmapped Coordinate</span>
        <h1 className="mt-4 font-display text-[clamp(3rem,7vw,5.75rem)] leading-none font-light text-[var(--color-charcoal)]">
          This Space Does Not Exist.
        </h1>
        <p className="mt-4 max-w-md text-base text-[var(--color-mushroom)]">
          The page or commission dossier you requested has moved or is not part of the active archive.
        </p>
        <AppLink
          href="/"
          className="cursor-target atelier-label mt-8 inline-flex min-h-[46px] items-center gap-2 border border-[var(--color-charcoal)] px-7 py-3 text-[var(--color-charcoal)] transition-colors hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return to Atelier Noir</span>
        </AppLink>
      </div>
      <Section12Footer />
    </div>
  );
}
