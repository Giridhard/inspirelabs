import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[80vh] flex-col items-center justify-center gap-8 pt-section pb-section text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-mute">
        404 / off the operating system
      </span>
      <h1 className="max-w-3xl text-h1 text-ink">This page is quiet on purpose.</h1>
      <p className="max-w-md text-body text-ink-soft">
        The page you're looking for either moved into stealth or never made it past planning.
      </p>
      <Button href="/" withArrow>Back to the system</Button>
    </section>
  );
}
