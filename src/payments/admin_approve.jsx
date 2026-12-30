import { useState } from 'react'
import { APPROVAL_ADMIN_EMAIL, useApp } from '../context/AppContext'

export default function AdminApprove() {
  const {
    user,
    signin,
    signout,
    adminDeposits,
    approveDeposit,
    rejectDeposit,
    refreshAdminDeposits,
    navigate,
  } = useApp()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [filter, setFilter] = useState('Pending')
  const [actionMsg, setActionMsg] = useState('')

  const isApprovalAdmin =
    user?.role === 'approval_admin' || user?.email === APPROVAL_ADMIN_EMAIL

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    if (email.trim().toLowerCase() !== APPROVAL_ADMIN_EMAIL) {
      setLoginError(`Only the dedicated Deposit Approval Admin (${APPROVAL_ADMIN_EMAIL}) can sign in here.`)
      return
    }
    const res = await signin({ email, password })
    if (!res.ok) {
      setLoginError(res.error)
    }
  }

  const handleQuickFill = () => {
    setEmail(APPROVAL_ADMIN_EMAIL)
    setPassword('TeslaApprove2026!')
    setLoginError('')
  }

  const handleApprove = async (txnId) => {
    setActionMsg('')
    const res = await approveDeposit(txnId)
    if (res?.ok) {
      setActionMsg(`Deposit ${txnId} approved! Customer balance updated and withdrawals unlocked.`)
    }
  }

  const handleReject = async (txnId) => {
    setActionMsg('')
    const res = await rejectDeposit(txnId)
    if (res?.ok) {
      setActionMsg(`Deposit ${txnId} marked as Rejected.`)
    }
  }

  if (!isApprovalAdmin) {
    return (
      <section className="mx-auto flex min-h-[calc(100vh-140px)] max-w-md items-center justify-center px-4 py-12">
        <div className="w-full rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
              Admin Only • Deposit Approvals
            </span>
            <button
              onClick={() => navigate('home')}
              className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
            >
              ← Main Site
            </button>
          </div>

          <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
            Deposit Approval Login
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
            Special login for the Deposit Approval Admin (separate from Support Care) to review and approve pending BTC deposits.
          </p>

          {loginError && (
            <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-600 dark:text-red-400">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                Approval Admin Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={APPROVAL_ADMIN_EMAIL}
                className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter approval admin password"
                className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-red-600 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/25 hover:bg-red-500 transition-colors cursor-pointer"
            >
              Sign In to Approval Desk
            </button>
          </form>

          <div className="mt-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 p-3 text-center">
            <p className="text-[11px] text-slate-500 dark:text-zinc-400">
              Admin Email: <span className="font-mono font-semibold text-slate-800 dark:text-zinc-200">{APPROVAL_ADMIN_EMAIL}</span>
            </p>
            <button
              type="button"
              onClick={handleQuickFill}
              className="mt-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
            >
              Quick Fill Approval Admin Credentials
            </button>
          </div>
        </div>
      </section>
    )
  }

  const pendingCount = adminDeposits.filter((d) => d.status === 'Pending').length
  const completedCount = adminDeposits.filter((d) => d.status === 'Completed').length
  const rejectedCount = adminDeposits.filter((d) => d.status === 'Rejected').length

  const filteredDeposits = adminDeposits.filter((d) =>
    filter === 'All' ? true : d.status === filter
  )

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            Live Treasury Control
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            Deposit Approval Portal
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Signed in as <span className="font-semibold text-slate-800 dark:text-zinc-200">{user.email}</span> • Auto-refreshing every 2.5s
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={refreshAdminDeposits}
            className="rounded-xl border border-slate-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            Refresh Now
          </button>
          <button
            onClick={signout}
            className="rounded-xl border border-red-300 dark:border-red-900/60 px-4 py-2 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5">
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">Pending Approvals</p>
          <p className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">{pendingCount}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Approved Deposits</p>
          <p className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">{completedCount}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <p className="text-xs font-semibold text-red-600 dark:text-red-400">Rejected</p>
          <p className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">{rejectedCount}</p>
        </div>
      </div>

      {actionMsg && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          {actionMsg}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['Pending', 'All', 'Completed', 'Rejected'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              filter === tab
                ? 'bg-red-600 text-white'
                : 'bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Deposits Table */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/70 text-xs uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              <tr>
                <th className="px-6 py-3.5">Investor</th>
                <th className="px-6 py-3.5">BTC Details / TXID</th>
                <th className="px-6 py-3.5">Reference</th>
                <th className="px-6 py-3.5">Date</th>
                <th className="px-6 py-3.5">Amount</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
              {filteredDeposits.map((dep) => (
                <tr key={dep.id} className="hover:bg-slate-50/70 dark:hover:bg-zinc-800/40">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-900 dark:text-white">{dep.userName}</p>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">{dep.userEmail}</p>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-600 dark:text-zinc-300 max-w-[200px] truncate">
                    {dep.details || dep.method}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-slate-500 dark:text-zinc-400">
                    {dep.reference}
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-500 dark:text-zinc-400">
                    {new Date(dep.date).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                    ${Number(dep.amount).toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        dep.status === 'Completed'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : dep.status === 'Rejected'
                            ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                            : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {dep.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {dep.status === 'Pending' ? (
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleApprove(dep.id)}
                          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(dep.id)}
                          className="rounded-lg border border-red-300 dark:border-red-900/60 px-3 py-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 dark:text-zinc-500">—</span>
                    )}
                  </td>
                </tr>
              ))}
              {filteredDeposits.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-slate-500 dark:text-zinc-400">
                    No {filter.toLowerCase()} deposits found.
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
