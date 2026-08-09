export function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-ink/85 border-b border-white/5">
      <div className="container-px mx-auto flex items-center justify-between h-18 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-gold rounded-full" />
          <span className="font-display text-lg tracking-wide">Reserve</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted">
          <a href="#how" className="hover:text-paper transition-colors">How it works</a>
          <a href="#features" className="hover:text-paper transition-colors">Features</a>
          <a href="#faq" className="hover:text-paper transition-colors">FAQ</a>
        </nav>
        <a
          href="#join"
          className="bg-gold text-ink text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-gold-light transition-colors"
        >
          Join Waitlist
        </a>
      </div>
    </header>
  );
}
