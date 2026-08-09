const steps = [
  {
    n: '01',
    title: 'Connect your income',
    body: 'Link the accounts or wallets your payments land in. Reserve only reads incoming amounts — it never touches your money directly.',
  },
  {
    n: '02',
    title: 'Set your typical week',
    body: 'Tell Reserve what an average week looks like for you. That number becomes the line above which savings kick in.',
  },
  {
    n: '03',
    title: 'Reserve grows on its own',
    body: 'Earn above your typical week, and a share moves into your reserve automatically. Earn below it, and nothing is touched.',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="container-px mx-auto py-20 md:py-28 border-t border-white/5">
      <div className="max-w-xl mb-14">
        <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">How it works</p>
        <h2 className="font-display text-3xl md:text-4xl">Three steps. Then it runs quietly in the background.</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {steps.map((s) => (
          <div key={s.n}>
            <p className="font-mono text-sm text-gold mb-4">{s.n}</p>
            <h3 className="font-display text-xl mb-3">{s.title}</h3>
            <p className="text-muted leading-relaxed text-sm">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
