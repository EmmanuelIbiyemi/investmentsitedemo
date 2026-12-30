import { useApp } from '../context/AppContext'

export default function WelcomeBonusModal() {
  const { user, showWelcomeModal, setShowWelcomeModal, navigate } = useApp()

  if (!showWelcomeModal || !user) return null

  const handleWithdrawBonus = () => {
    setShowWelcomeModal(false)
    navigate('withdrawal', { withdrawAmount: 500 })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-2xl">
        {/* Accent Glow */}
        <div className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-red-600/20 blur-3xl" />

        <div className="relative">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-500/30">
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <div className="text-center">
            <span className="inline-flex items-center rounded-full bg-red-600/10 px-3 py-1 text-xs font-semibold text-red-600 dark:text-red-400">
              Welcome to investTesla
            </span>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
              $500.00 Welcome Bonus Credited!
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
              Welcome aboard, <span className="font-semibold text-slate-900 dark:text-white">{user.name}</span>. Your account has been credited with a <span className="font-semibold text-emerald-600 dark:text-emerald-400">$500.00</span> welcome bonus. You can invest it in Tesla plans or withdraw it directly through our payment section.
            </p>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/70 p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 dark:text-zinc-400">Available Balance</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">
                ${Number(user.balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Ready to Withdraw
            </span>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleWithdrawBonus}
              className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 hover:bg-red-500 transition-colors cursor-pointer"
            >
              Withdraw $500 Bonus →
            </button>
            <button
              onClick={() => setShowWelcomeModal(false)}
              className="flex-1 rounded-xl border border-slate-200 dark:border-zinc-700 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Explore Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
