import { useState } from 'react'
import { useApp } from '../context/AppContext'

const TESLA_PLANS = [
  {
    id: 'tsla-equity',
    name: 'TSLA Core Equity',
    badge: 'Popular',
    estReturn: '+18.5% YoY Hist.',
    min: 50,
    desc: 'Direct fractional allocation into Tesla, Inc. (NASDAQ: TSLA) common stock.',
  },
  {
    id: 'tsla-energy',
    name: 'Tesla Megapack Energy',
    badge: 'Fixed Yield',
    estReturn: '8.4% Est. APY',
    min: 100,
    desc: 'Backed by utility-scale Tesla Megapack & Solar Roof storage contracts.',
  },
  {
    id: 'tsla-ai',
    name: 'Autopilot & Robotaxi AI',
    badge: 'Growth',
    estReturn: '14.2% Target',
    min: 100,
    desc: 'Focused growth allocation into Tesla FSD, Dojo AI compute, and Optimus.',
  },
]

export default function Dashboard() {
  const { user, transactions, navigate, investInPlan } = useApp()
  const [selectedPlan, setSelectedPlan] = useState(TESLA_PLANS[0])
  const [investAmount, setInvestAmount] = useState('250')
  const [feedback, setFeedback] = useState({ type: '', text: '' })

  if (!user) return null

  const totalValue = Number(user.balance) + Number(user.investedBalance || 0)

  const handleInvest = async (e) => {
    e.preventDefault()
    setFeedback({ type: '', text: '' })
    const res = await investInPlan({ planName: selectedPlan.name, amount: investAmount })
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.error })
    } else {
      setFeedback({
        type: 'success',
        text: `Successfully allocated $${Number(investAmount).toFixed(2)} into ${selectedPlan.name}.`,
      })
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Header + Welcome Bonus Banner */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">
            investTesla Portfolio
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Welcome back, {user.name}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => navigate('deposit')}
            className="rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            + Deposit Funds
          </button>
          <button
            onClick={() => navigate('withdrawal', { withdrawAmount: user.balance >= 500 ? 500 : user.balance })}
            className="rounded-xl bg-red-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-600/25 hover:bg-red-500 transition-colors cursor-pointer"
          >
            Payment / Withdraw Funds →
          </button>
        </div>
      </div>

      {/* $500 Welcome Bonus Callout */}
      <div className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-white to-red-500/10 dark:from-emerald-500/15 dark:via-zinc-900 dark:to-red-500/15 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <span>★</span> $500.00 Welcome Bonus Active
            </div>
            <p className="text-sm text-slate-700 dark:text-zinc-300">
              Your $500.00 sign-in welcome bonus is credited to your account. Invest it into Tesla plans below or withdraw it anytime via the Payment section.
            </p>
          </div>
          <button
            onClick={() => navigate('withdrawal', { withdrawAmount: 500 })}
            className="shrink-0 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-500 transition-colors cursor-pointer"
          >
            Withdraw $500 Bonus
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">Available Cash Balance</p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            ${Number(user.balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Ready to invest or withdraw</p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">Invested in Tesla (TSLA)</p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            ${Number(user.investedBalance || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">100% Tesla ecosystem allocation</p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">Total Account Value</p>
          <p className="mt-2 text-3xl font-extrabold text-red-600 dark:text-red-400">
            ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">{transactions.length} recorded transactions</p>
        </div>
      </div>

      {/* Invest in Tesla Plans + Recent Activity */}
      <div className="grid gap-8 lg:grid-cols-5">
        {/* Allocate to Tesla */}
        <div className="lg:col-span-3 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Invest in Tesla Plans</h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Select a Tesla-only investment vehicle and allocate from your available balance.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {TESLA_PLANS.map((plan) => {
              const active = selectedPlan.id === plan.id
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlan(plan)}
                  className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-red-600 bg-red-50/70 dark:bg-red-500/10 ring-1 ring-red-600'
                      : 'border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <span className="inline-block rounded-md bg-slate-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:text-zinc-300">
                    {plan.badge}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">{plan.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">{plan.estReturn}</p>
                </button>
              )
            })}
          </div>

          <div className="rounded-2xl bg-slate-50 dark:bg-zinc-950 p-4 border border-slate-100 dark:border-zinc-800 text-xs text-slate-600 dark:text-zinc-400">
            <span className="font-semibold text-slate-900 dark:text-white">{selectedPlan.name}:</span> {selectedPlan.desc}
          </div>

          {feedback.text && (
            <div
              className={`rounded-xl px-4 py-3 text-xs font-medium ${
                feedback.type === 'error'
                  ? 'border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
                  : 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {feedback.text}
            </div>
          )}

          <form onSubmit={handleInvest} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">$</span>
              <input
                type="number"
                min="10"
                step="0.01"
                value={investAmount}
                onChange={(e) => setInvestAmount(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 pl-8 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-red-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-500 transition-colors cursor-pointer"
            >
              Allocate to Tesla
            </button>
          </form>
        </div>

        {/* Recent Transactions Preview */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Activity</h2>
              <button
                onClick={() => navigate('transactions')}
                className="text-xs font-semibold text-red-600 hover:text-red-500 dark:text-red-400 cursor-pointer"
              >
                View All →
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {transactions.slice(0, 5).map((txn) => (
                <div
                  key={txn.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-950/60 px-3.5 py-2.5"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">{txn.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                      {new Date(txn.date).toLocaleDateString()} • {txn.status}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-bold ${
                      txn.amount >= 0
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-800 dark:text-zinc-200'
                    }`}
                  >
                    {txn.amount >= 0 ? `+$${txn.amount.toFixed(2)}` : `-$${Math.abs(txn.amount).toFixed(2)}`}
                  </span>
                </div>
              ))}
              {transactions.length === 0 && (
                <p className="text-xs text-slate-500 dark:text-zinc-400 py-4">No transactions yet.</p>
              )}
            </div>
          </div>

          <button
            onClick={() => navigate('transactions')}
            className="mt-5 w-full rounded-xl border border-slate-200 dark:border-zinc-700 py-2.5 text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            Open Full Transaction Ledger
          </button>
        </div>
      </div>
    </section>
  )
}
