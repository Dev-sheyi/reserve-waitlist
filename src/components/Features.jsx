const features = [
  {
    title: 'No fixed monthly target',
    body: 'Traditional savings apps ask for a flat amount every month. Reserve scales with what actually came in this week.',
  },
  {
    title: 'Multiple income sources',
    body: 'Freelance invoices, gig payouts, side income — Reserve reads across all of them to see your real weekly picture.',
  },
  {
    title: 'Reserve stays reachable',
    body: "It's a cushion, not a lockbox. Move money back out in seconds when a slow week needs it.",
  },
  {
    title: 'Weekly, not monthly, view',
    body: 'Freelance income swings week to week. Reserve tracks and adjusts on that same rhythm, not a monthly average that hides the swings.',
  },
];

export function Features() {
  return (
    <section id="features" className="bg-ink-2/50 border-y border-white/5 py-20 md:py-28">
      <div className="container-px mx-auto">
        <div className="max-w-xl mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Built for irregular income</p>
          <h2 className="font-display text-3xl md:text-4xl">Not a budgeting app wearing a savings label.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-ink border border-white/10 rounded-2xl p-7 hover:border-gold/40 transition-colors">
              <h3 className="font-display text-lg mb-2.5">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
