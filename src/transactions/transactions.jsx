import { useState } from 'react'
import { useApp } from '../context/AppContext'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'bonus', label: 'Bonuses' },
  { id: 'deposit', label: 'Deposits' },
  { id: 'withdrawal', label: 'Withdrawals' },
  { id: 'investment', label: 'Tesla Plans' },
]

export default function Transactions() {
  const { user, transactions, navigate } = useApp()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  if (!user) return null

  const filtered = transactions.filter((txn) => {
    const matchesType = filter === 'all' || txn.type === filter
    const q = search.trim().toLowerCase()
    const matchesQuery =
      !q ||
      txn.title.toLowerCase().includes(q) ||
      txn.reference.toLowerCase().includes(q) ||
      txn.method.toLowerCase().includes(q)
    return matchesType && matchesQuery
  })

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">
            Ledger
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Your Transactions
          </h1>
        </div>
        <div className="flex gap-2.5">
          <button
            onClick={() => navigate('deposit')}
            className="rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 cursor-pointer"
          >
            + Deposit
          </button>
          <button
            onClick={() => navigate('withdrawal')}
            className="rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-500 cursor-pointer"
          >
            Withdraw
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                filter === f.id
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search reference, method, or title..."
          className="w-full md:w-64 rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3.5 py-2 text-xs text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/70 text-xs uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              <tr>
                <th className="px-6 py-3.5">Transaction</th>
                <th className="px-6 py-3.5">Method</th>
                <th className="px-6 py-3.5">Reference</th>
                <th className="px-6 py-3.5">Date</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
              {filtered.map((txn) => (
                <tr key={txn.id} className="hover:bg-slate-50/70 dark:hover:bg-zinc-800/40 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-900 dark:text-white">{txn.title}</p>
                    {txn.details && (
                      <p className="text-xs text-slate-500 dark:text-zinc-400">{txn.details}</p>
                    )}
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-600 dark:text-zinc-300">{txn.method}</td>
                  <td className="px-6 py-4 font-mono text-xs text-slate-500 dark:text-zinc-400">{txn.reference}</td>
                  <td className="px-6 py-4 text-xs text-slate-500 dark:text-zinc-400">
                    {new Date(txn.date).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        txn.status === 'Completed'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : txn.status === 'Rejected'
                            ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                            : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {txn.status}
                    </span>
                  </td>
                  <td
                    className={`px-6 py-4 text-right font-bold ${
                      txn.amount >= 0
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {txn.amount >= 0 ? `+$${txn.amount.toFixed(2)}` : `-$${Math.abs(txn.amount).toFixed(2)}`}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-slate-500 dark:text-zinc-400">
                    No matching transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
