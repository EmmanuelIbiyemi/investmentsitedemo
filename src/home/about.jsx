import { useApp } from '../context/AppContext'

export default function About() {
  const { navigate, user } = useApp()

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">
          About investTesla
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Built Exclusively for Tesla Investors
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-zinc-400">
          Unlike generic brokerages cluttered with thousands of unrelated tickers, <span className="font-semibold text-slate-900 dark:text-white">investTesla</span> focuses 100% on the Tesla ecosystem—electric vehicles, Megapack grid storage, Dojo AI supercomputing, and autonomous Robotaxi mobility.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: 'Institutional-Grade Security',
            desc: 'Protected with multi-layer encryption, Fireblocks-inspired custody architecture, and real-time transaction auditing.',
          },
          {
            title: 'Instant $500 Welcome Bonus',
            desc: 'Every verified member receives $500.00 upon signing in, ready to invest in Tesla plans or withdraw through our payment section.',
          },
          {
            title: 'Transparent Ledger',
            desc: 'Every bonus, deposit, investment allocation, and withdrawal is recorded with a unique reference ID in your transaction history.',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">{card.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Ready to experience investTesla?
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
            Claim your $500.00 welcome bonus and start tracking your Tesla portfolio today.
          </p>
        </div>
        <button
          onClick={() => navigate(user ? 'dashboard' : 'signup')}
          className="rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/25 hover:bg-red-500 transition-colors cursor-pointer"
        >
          {user ? 'Go to Dashboard' : 'Create Free Account'}
        </button>
      </div>
    </section>
  )
}
