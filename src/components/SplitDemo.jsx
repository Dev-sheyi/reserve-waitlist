import { useMemo, useState } from 'react';

const BASELINE = 60000; // a "typical" week, in Naira — below this, Reserve sets nothing aside
const RESERVE_RATE = 0.35; // share of income above baseline that gets set aside

function formatNaira(n) {
  return `₦${Math.round(n).toLocaleString('en-NG')}`;
}

export function SplitDemo() {
  const [income, setIncome] = useState(95000);

  const { reserve, spend } = useMemo(() => {
    const above = Math.max(0, income - BASELINE);
    const reserveAmt = above * RESERVE_RATE;
    return { reserve: reserveAmt, spend: income - reserveAmt };
  }, [income]);

  const reservePct = income > 0 ? (reserve / income) * 100 : 0;

  return (
    <div className="bg-ink-2 border border-white/10 rounded-2xl p-6 md:p-8 w-full max-w-md">
      <p className="text-xs uppercase tracking-widest text-muted mb-1">This week you made</p>
      <div className="flex items-baseline gap-2 mb-5">
        <span className="font-mono text-3xl md:text-4xl text-paper">{formatNaira(income)}</span>
      </div>

      <input
        type="range"
        min={20000}
        max={220000}
        step={1000}
        value={income}
        onChange={(e) => setIncome(Number(e.target.value))}
        className="w-full accent-gold mb-6"
        aria-label="Adjust this week's income"
      />

      <div className="h-4 rounded-full overflow-hidden bg-ink flex mb-5">
        <div
          className="h-full bg-mint transition-all duration-300 ease-out"
          style={{ width: `${100 - reservePct}%` }}
        />
        <div
          className="h-full bg-gold transition-all duration-300 ease-out"
          style={{ width: `${reservePct}%` }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted mb-1">
            <span className="w-2 h-2 rounded-full bg-mint inline-block" /> To spend
          </p>
          <p className="font-mono text-xl text-paper">{formatNaira(spend)}</p>
        </div>
        <div>
          <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted mb-1">
            <span className="w-2 h-2 rounded-full bg-gold inline-block" /> To reserve
          </p>
          <p className="font-mono text-xl text-gold-light">{formatNaira(reserve)}</p>
        </div>
      </div>

      <p className="text-xs text-muted mt-5 leading-relaxed">
        Reserve only sets money aside above your typical week ({formatNaira(BASELINE)}) — so a slow
        week never gets squeezed to feed savings.
      </p>
    </div>
  );
}
