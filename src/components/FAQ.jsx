import { useState } from 'react';

const faqs = [
  {
    q: 'What counts as a "typical week"?',
    a: "You set it yourself when you sign up — usually your average income over the last few months. You can change it any time as your income changes.",
  },
  {
    q: 'Can I take money back out of Reserve?',
    a: 'Yes, any time. Reserve is a cushion you control, not a locked savings product.',
  },
  {
    q: 'Which banks and platforms does it connect to?',
    a: "We're building support for major Nigerian bank accounts and popular freelance/gig payout platforms first, with more added based on waitlist demand.",
  },
  {
    q: 'Is there a fee?',
    a: "Pricing hasn't been finalized. Waitlist members will be the first to know and will get early access to launch pricing.",
  },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10 py-5">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between text-left gap-4"
        aria-expanded={open}
      >
        <span className="font-display text-lg">{q}</span>
        <span className="text-gold text-xl leading-none flex-none">{open ? '−' : '+'}</span>
      </button>
      {open && <p className="text-muted text-sm leading-relaxed mt-3 max-w-2xl">{a}</p>}
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="container-px mx-auto py-20 md:py-28">
      <div className="max-w-xl mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Questions</p>
        <h2 className="font-display text-3xl md:text-4xl">Good to know</h2>
      </div>
      <div className="max-w-2xl">
        {faqs.map((f) => <FaqItem key={f.q} {...f} />)}
      </div>
    </section>
  );
}
