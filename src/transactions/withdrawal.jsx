import { useState } from 'react'
import { useApp } from '../context/AppContext'

const PAYOUT_METHODS = [
  { id: 'Bank Transfer (ACH)', placeholder: 'Routing & Account Number (e.g. •••• 8921)' },
  { id: 'Debit Card Instant', placeholder: '16-digit Debit Card (e.g. 4242 •••• 4242)' },
  { id: 'BTC / USDC Wallet', placeholder: 'Wallet Address (bc1q... or 0x...)' },
  { id: 'PayPal', placeholder: 'PayPal Email Address' },
]

export default function Withdrawal() {
  const { user, hasDeposited, withdrawFunds, withdrawPreset, navigate } = useApp()
  const [selectedMethod, setSelectedMethod] = useState(PAYOUT_METHODS[0])
  const [amount, setAmount] = useState(() => withdrawPreset || '500')
  const [destination, setDestination] = useState('')
  const [status, setStatus] = useState({ type: '', text: '' })

  if (!user) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: '', text: '' })

    if (!hasDeposited) {
      setStatus({
        type: 'error',
        text: 'Please make a Bitcoin (BTC) deposit first to unlock withdrawals.',
      })
      return
    }

    if (!destination.trim()) {
      setStatus({ type: 'error', text: `Please enter your ${selectedMethod.id} payout details.` })
      return
    }

    const res = await withdrawFunds({
      amount,
      method: selectedMethod.id,
      destination: destination.trim(),
    })

    if (!res.ok) {
      setStatus({ type: 'error', text: res.error })
    } else {
      setStatus({
        type: 'success',
        text: `Withdrawal of $${Number(amount).toFixed(2)} to ${selectedMethod.id} submitted! Reference: ${res.transaction.reference}`,
      })
      setDestination('')
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">
            Payment & Payout Section
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Withdraw Funds & Welcome Bonus
          </h1>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5">
          <p className="text-[11px] text-slate-500 dark:text-zinc-400">Withdrawable Balance</p>
          <p className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
            ${Number(user.balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {!hasDeposited && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-bold text-amber-700 dark:text-amber-400">
              Crypto Deposit Required Before Withdrawal
            </p>
            <p className="text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
              To activate your payout channel and withdraw your $500.00 welcome bonus or profits, you must complete at least one Bitcoin (BTC) deposit first.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('deposit')}
            className="shrink-0 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-zinc-950 hover:bg-amber-400 transition-colors cursor-pointer"
          >
            Deposit BTC Now →
          </button>
        </div>
      )}

      <div className="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm">
        {status.text && (
          <div
            className={`mb-5 rounded-xl px-4 py-3 text-xs font-medium ${
              status.type === 'error'
                ? 'border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
                : 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
            }`}
          >
            {status.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
              Choose Payment Method
            </label>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
              {PAYOUT_METHODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMethod(m)}
                  className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    selectedMethod.id === m.id
                      ? 'border-red-600 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400'
                      : 'border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:border-slate-300 dark:hover:border-zinc-700'
                  }`}
                >
                  {m.id}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                Withdrawal Amount (USD)
              </label>
              <div className="flex gap-2">
                {user.balance >= 500 && (
                  <button
                    type="button"
                    onClick={() => setAmount('500')}
                    className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    $500 Welcome Bonus
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setAmount(String(user.balance))}
                  className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                >
                  Max (${Number(user.balance).toFixed(2)})
                </button>
              </div>
            </div>
            <div className="relative mt-2">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">$</span>
              <input
                type="number"
                min="1"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 pl-8 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
              {selectedMethod.id} Destination
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder={selectedMethod.placeholder}
              className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              disabled={!hasDeposited}
              className={`flex-1 rounded-xl py-3 text-sm font-semibold text-white transition-colors ${
                hasDeposited
                  ? 'bg-red-600 shadow-lg shadow-red-600/25 hover:bg-red-500 cursor-pointer'
                  : 'bg-slate-400 dark:bg-zinc-700 cursor-not-allowed opacity-70'
              }`}
            >
              {hasDeposited ? 'Process Withdrawal' : 'Deposit BTC Required to Withdraw'}
            </button>
            <button
              type="button"
              onClick={() => navigate('transactions')}
              className="rounded-xl border border-slate-300 dark:border-zinc-700 px-5 py-3 text-sm font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              View Transactions
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
