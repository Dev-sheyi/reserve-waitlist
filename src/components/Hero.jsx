import { useState } from 'react';
import { SplitDemo } from './SplitDemo.jsx';

export function Hero() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-40"
        style={{ background: 'radial-gradient(60% 50% at 80% 10%, rgba(201,166,60,0.18), transparent)' }}
        aria-hidden="true"
      />
      <div className="container-px mx-auto relative grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center py-20 md:py-28">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold mb-5">For freelance &amp; gig income</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] mb-6">
            Savings that move<br />with your income.
          </h1>
          <p className="text-muted text-lg max-w-lg mb-9 leading-relaxed">
            Reserve watches the weeks you earn more and quietly sets a share aside — so the weeks
            you earn less, you've already got a cushion. No fixed monthly amount to fail at.
          </p>
          {submitted ? (
            <div id="join" className="max-w-md bg-ink-2 border border-mint/30 rounded-full px-6 py-3.5 text-sm text-mint-light" style={{ color: '#A4CDBA' }}>
              You're on the list — we'll email {email} when early access opens.
            </div>
          ) : (
            <>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md" id="join" onSubmit={handleSubmit}>
                <label htmlFor="hero-email" className="sr-only">Email address</label>
                <input
                  id="hero-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="flex-1 bg-ink-2 border border-white/10 rounded-full px-5 py-3.5 text-sm placeholder:text-muted focus:outline-none focus:border-gold"
                />
                <button
                  type="submit"
                  className="bg-gold text-ink font-semibold px-6 py-3.5 rounded-full hover:bg-gold-light transition-colors whitespace-nowrap"
                >
                  Join the waitlist
                </button>
              </form>
              <p className="text-xs text-muted mt-3">No spam. One email when we launch.</p>
            </>
          )}
        </div>

        <div className="flex justify-center lg:justify-end">
          <SplitDemo />
        </div>
      </div>
    </section>
  );
}