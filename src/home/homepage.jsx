import { useApp } from '../context/AppContext'

const TRUSTED_PLATFORMS = [
  { name: 'NASDAQ', role: 'Real-Time TSLA Feed' },
  { name: 'Stripe', role: 'Global Card & Bank Rails' },
  { name: 'Plaid', role: 'Instant Bank Verification' },
  { name: 'Fireblocks', role: 'Institutional Custody' },
  { name: 'Chainlink', role: 'On-Chain Proof & Settlement' },
  { name: 'Bloomberg', role: 'Market Analytics' },
]

const TESLA_PILLARS = [
  {
    title: 'TSLA Fractional Equity',
    tag: 'Core Growth',
    apy: 'Market Linked',
    desc: 'Own fractional shares of Tesla, Inc. starting from $10 with zero commission and instant execution.',
  },
  {
    title: 'Tesla Energy & Megapack',
    tag: 'Clean Yield',
    apy: '8.4% Est. APY',
    desc: 'Allocate capital into grid-scale Megapack and Solar Roof infrastructure deployments.',
  },
  {
    title: 'Autopilot & Robotaxi AI',
    tag: 'High Conviction',
    apy: '14.2% Target',
    desc: 'Targeted exposure to Tesla Dojo compute, Full Self-Driving (FSD), and Optimus robotics.',
  },
]

export default function HomePage() {
  const { navigate, user } = useApp()

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-zinc-800/80">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-red-600/15 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:px-8">
          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/25 bg-red-500/10 px-3.5 py-1.5 text-xs font-semibold text-red-600 dark:text-red-400">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              100% Dedicated to Tesla (TSLA) Investments
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Invest in the Future of{' '}
              <span className="bg-gradient-to-r from-red-600 to-rose-400 bg-clip-text text-transparent">
                Tesla
              </span>
              , Simplified.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-lg">
              investTesla is the focused wealth platform built exclusively for Tesla believers. Sign in today and receive an instant{' '}
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">$500.00 Welcome Bonus</span>—invest it in TSLA plans or withdraw it directly through our payment section.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {user ? (
                <>
                  <button
                    onClick={() => navigate('dashboard')}
                    className="rounded-xl bg-red-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 hover:bg-red-500 transition-colors cursor-pointer"
                  >
                    Open Portfolio Dashboard →
                  </button>
                  <button
                    onClick={() => navigate('withdrawal', { withdrawAmount: 500 })}
                    className="rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    Payment / Withdraw Bonus
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => navigate('signup')}
                    className="rounded-xl bg-red-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 hover:bg-red-500 transition-colors cursor-pointer"
                  >
                    Sign Up & Claim $500 Bonus
                  </button>
                  <button
                    onClick={() => navigate('signin')}
                    className="rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    Sign In
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-slate-500 dark:text-zinc-400">
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-500 font-bold">✓</span> $500 Welcome Bonus on Sign In
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-500 font-bold">✓</span> Instant Transaction Ledger
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-500 font-bold">✓</span> Dark & Light Mode
              </span>
            </div>
          </div>

          {/* Right Live-Style TSLA Card */}
          <div className="relative z-10">
            <div className="animate-float-slow rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-600 text-white font-bold">
                    T
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">Tesla, Inc. (TSLA)</h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">NASDAQ • Clean Energy & AI</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  +4.82% Today
                </span>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Reference Price
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">$268.40</p>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    New Member Bonus
                  </p>
                  <p className="mt-1 text-lg font-bold text-emerald-600 dark:text-emerald-400">+$500.00</p>
                </div>
              </div>

              {/* Minimal SVG Sparkline */}
              <div className="mt-5 rounded-2xl bg-slate-50 dark:bg-zinc-950 p-4 border border-slate-100 dark:border-zinc-800">
                <svg viewBox="0 0 320 90" className="h-24 w-full overflow-visible">
                  <defs>
                    <linearGradient id="tslaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 72 Q 35 65, 65 55 T 130 48 T 195 30 T 260 22 T 320 8 L 320 90 L 0 90 Z"
                    fill="url(#tslaGrad)"
                  />
                  <path
                    d="M0 72 Q 35 65, 65 55 T 130 48 T 195 30 T 260 22 T 320 8"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="mt-2 flex justify-between text-[11px] text-slate-400 dark:text-zinc-500">
                  <span>9:30 AM</span>
                  <span>12:00 PM</span>
                  <span>2:30 PM</span>
                  <span>4:00 PM</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-slate-50 dark:bg-zinc-950 p-3 border border-slate-100 dark:border-zinc-800">
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">Active Investors</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">48,200+</p>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-zinc-950 p-3 border border-slate-100 dark:border-zinc-800">
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">Assets Tracked</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">$184M</p>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-zinc-950 p-3 border border-slate-100 dark:border-zinc-800">
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">Avg Payout</p>
                  <p className="mt-0.5 text-sm font-bold text-emerald-600 dark:text-emerald-400">&lt; 15 min</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Many Platforms Section */}
      <section className="border-b border-slate-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-900/40 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
            Trusted Infrastructure & Platform Integrations
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {TRUSTED_PLATFORMS.map((platform) => (
              <div
                key={platform.name}
                className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-center shadow-sm"
              >
                <span className="text-sm font-bold text-slate-900 dark:text-white">{platform.name}</span>
                <span className="mt-1 text-[11px] text-slate-500 dark:text-zinc-400">{platform.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tesla-Only Investment Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">
              Pure-Play Tesla Exposure
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Three Ways to Grow With Tesla
            </h2>
          </div>
          <button
            onClick={() => navigate(user ? 'dashboard' : 'signup')}
            className="text-sm font-semibold text-red-600 hover:text-red-500 dark:text-red-400 cursor-pointer"
          >
            Explore Investment Plans →
          </button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TESLA_PILLARS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm hover:border-red-500/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-slate-100 dark:bg-zinc-800 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-zinc-300">
                    {item.tag}
                  </span>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{item.apy}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">{item.desc}</p>
              </div>
              <button
                onClick={() => navigate(user ? 'dashboard' : 'signup')}
                className="mt-6 w-full rounded-xl border border-slate-200 dark:border-zinc-700 py-2.5 text-xs font-semibold text-slate-800 dark:text-zinc-200 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors cursor-pointer"
              >
                {user ? 'Allocate in Dashboard' : 'Start With $500 Bonus'}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
