export function FinalCTA() {
  return (
    <section className="border-t border-white/5 py-20 md:py-24">
      <div className="container-px mx-auto text-center max-w-xl">
        <h2 className="font-display text-3xl md:text-4xl mb-5">Be first to try Reserve.</h2>
        <p className="text-muted mb-8">Join the waitlist — we'll email you the moment early access opens.</p>
        <a
          href="#join"
          className="inline-block bg-gold text-ink font-semibold px-8 py-3.5 rounded-full hover:bg-gold-light transition-colors"
        >
          Join the waitlist
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="container-px mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-gold rounded-full" />
          <span className="font-display text-paper">Reserve</span>
        </div>
        <p>A concept product built as a portfolio piece — not a live financial service.</p>
      </div>
    </footer>
  );
}
