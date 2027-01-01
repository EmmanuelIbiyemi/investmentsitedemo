import { useState } from 'react'
import { UNIFIED_ADMIN_EMAIL, useApp } from '../context/AppContext'

const CANNED_REPLIES = [
  'Hello! To unlock withdrawals, please complete a Bitcoin (BTC) deposit on the Deposit page.',
  'Your $500.00 Welcome Bonus is active in your account balance!',
  'Your BTC deposit has been approved and your balance is updated!',
]

export default function AdminH() {
  const {
    user,
    isAdmin,
    signin,
    signout,
    chatThreads,
    sendAgentReply,
    markThreadReadByAgent,
    refreshChats,
    adminDeposits,
    approveDeposit,
    rejectDeposit,
    refreshAdminDeposits,
    navigate,
  } = useApp()

  const [activePanel, setActivePanel] = useState('chat') // 'chat' | 'approve'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')

  // Support chat state
  const [selectedThreadId, setSelectedThreadId] = useState(null)
  const [replyText, setReplyText] = useState('')

  // Deposit approval state
  const [depositFilter, setDepositFilter] = useState('Pending')
  const [actionMsg, setActionMsg] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    const res = await signin({ email, password })
    if (!res.ok) {
      setLoginError(res.error)
    } else if (res.role !== 'admin') {
      setLoginError('This account is not an admin account. Use your admin email.')
    }
  }

  const handleQuickFill = () => {
    setEmail(UNIFIED_ADMIN_EMAIL)
    setPassword('TeslaAdmin2026!')
    setLoginError('')
  }

  if (!isAdmin) {
    return (
      <section className="mx-auto flex min-h-[calc(100vh-140px)] max-w-md items-center justify-center px-4 py-12">
        <div className="w-full rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center rounded-full bg-red-600/15 px-3 py-1 text-xs font-semibold text-red-600 dark:text-red-400">
              Admin Console
            </span>
            <button
              onClick={() => navigate('home')}
              className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
            >
              ← Main Site
            </button>
          </div>

          <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
            investTesla Admin Login
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
            One unified login for both Customer Support Chat and Deposit Approvals.
          </p>

          {loginError && (
            <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-600 dark:text-red-400">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                Admin Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={UNIFIED_ADMIN_EMAIL}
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
                placeholder="Enter admin password"
                className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-red-600 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/25 hover:bg-red-500 transition-colors cursor-pointer"
            >
              Sign In to Admin Console
            </button>
          </form>

          <div className="mt-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 p-3 text-center">
            <p className="text-[11px] text-slate-500 dark:text-zinc-400">
              Admin Email: <span className="font-mono font-semibold text-slate-800 dark:text-zinc-200">{UNIFIED_ADMIN_EMAIL}</span>
            </p>
            <button
              type="button"
              onClick={handleQuickFill}
              className="mt-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
            >
              Quick Fill Admin Credentials
            </button>
          </div>
        </div>
      </section>
    )
  }

  const unreadChatsCount = chatThreads.reduce(
    (sum, t) => sum + (t.unreadByAgent || 0),
    0
  )
  const pendingDepositsCount = adminDeposits.filter((d) => d.status === 'Pending').length
  const completedCount = adminDeposits.filter((d) => d.status === 'Completed').length
  const rejectedCount = adminDeposits.filter((d) => d.status === 'Rejected').length

  const activeThread =
    chatThreads.find((t) => t.id === selectedThreadId) || chatThreads[0] || null

  const filteredDeposits = adminDeposits.filter((d) =>
    depositFilter === 'All' ? true : d.status === depositFilter
  )

  const handleSendReply = async (e) => {
    e.preventDefault()
    if (!activeThread || !replyText.trim()) return
    await sendAgentReply(activeThread.id, replyText)
    setReplyText('')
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

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Unified Admin Console
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {activePanel === 'chat' ? 'Customer Support Chat' : 'Deposit Approvals'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Signed in as <span className="font-semibold text-slate-800 dark:text-zinc-200">{user.email}</span> • Live sync active
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              refreshChats()
              refreshAdminDeposits()
            }}
            className="rounded-xl border border-slate-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            Refresh
          </button>
          <button
            onClick={signout}
            className="rounded-xl border border-red-300 dark:border-red-900/60 px-4 py-2 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Top Switcher (Chat <-> Approving) */}
      <div className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1.5 shadow-sm">
        <button
          type="button"
          onClick={() => setActivePanel('chat')}
          className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
            activePanel === 'chat'
              ? 'bg-red-600 text-white shadow-md shadow-red-600/25'
              : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
          }`}
        >
          <span>Support Chat</span>
          {unreadChatsCount > 0 && (
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                activePanel === 'chat'
                  ? 'bg-white text-red-600'
                  : 'bg-red-600 text-white'
              }`}
            >
              {unreadChatsCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActivePanel('approve')}
          className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
            activePanel === 'approve'
              ? 'bg-red-600 text-white shadow-md shadow-red-600/25'
              : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
          }`}
        >
          <span>Approving</span>
          {pendingDepositsCount > 0 && (
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                activePanel === 'approve'
                  ? 'bg-white text-red-600'
                  : 'bg-amber-500 text-zinc-950'
              }`}
            >
              {pendingDepositsCount}
            </span>
          )}
        </button>
      </div>

      {/* Main Content Area (switches in place on the same screen) */}
      {activePanel === 'chat' ? (
        <div className="grid min-h-[520px] overflow-hidden rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm md:grid-cols-3">
          {/* Left: Customer Threads */}
          <div className="border-b md:border-b-0 md:border-r border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-950/60 p-4 space-y-2">
            <h2 className="px-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              Conversations ({chatThreads.length})
            </h2>

            {chatThreads.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 dark:border-zinc-800 p-6 text-center text-xs text-slate-500 dark:text-zinc-400">
                No customer messages yet. Messages sent from any device will appear here automatically.
              </div>
            ) : (
              <div className="space-y-2">
                {chatThreads.map((thread) => {
                  const isSelected = activeThread?.id === thread.id
                  const lastMsg = thread.messages[thread.messages.length - 1]
                  return (
                    <button
                      key={thread.id}
                      onClick={() => {
                        setSelectedThreadId(thread.id)
                        markThreadReadByAgent(thread.id)
                      }}
                      className={`w-full rounded-2xl border p-3.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-red-600 bg-white dark:bg-zinc-900 shadow-sm'
                          : 'border-transparent hover:bg-white/80 dark:hover:bg-zinc-900/60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {thread.customerName}
                        </span>
                        {thread.unreadByAgent > 0 && (
                          <span className="rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white">
                            {thread.unreadByAgent} new
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-zinc-400 truncate">
                        {thread.customerEmail}
                      </p>
                      {lastMsg && (
                        <p className="mt-1.5 text-xs text-slate-600 dark:text-zinc-300 truncate">
                          {lastMsg.text}
                        </p>
                      )}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Right: Active Conversation & Reply Box */}
          <div className="md:col-span-2 flex flex-col justify-between">
            {activeThread ? (
              <>
                <div className="border-b border-slate-200 dark:border-zinc-800 px-6 py-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {activeThread.customerName}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                      {activeThread.customerEmail}
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    Active Thread
                  </span>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-3 max-h-[360px] bg-slate-50/40 dark:bg-zinc-950/30">
                  {activeThread.messages.map((msg) => {
                    const isAgentMsg = msg.sender === 'agent'
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isAgentMsg ? 'items-end' : 'items-start'}`}
                      >
                        <span className="mb-1 text-[10px] font-medium text-slate-400 dark:text-zinc-500">
                          {msg.senderName} •{' '}
                          {new Date(msg.timestamp).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                        <div
                          className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                            isAgentMsg
                              ? 'bg-red-600 text-white rounded-br-sm'
                              : 'border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-200 rounded-bl-sm'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="border-t border-slate-200 dark:border-zinc-800 p-4 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {CANNED_REPLIES.map((canned) => (
                      <button
                        key={canned}
                        type="button"
                        onClick={() => setReplyText(canned)}
                        className="rounded-full border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-2.5 py-1 text-[10px] font-medium text-slate-600 dark:text-zinc-300 hover:border-red-500 cursor-pointer"
                      >
                        {canned.slice(0, 42)}...
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSendReply} className="flex gap-2.5">
                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={`Reply to ${activeThread.customerName}...`}
                      className="flex-1 rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-red-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-500 transition-colors cursor-pointer"
                    >
                      Send Reply
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex h-full items-center justify-center p-8 text-sm text-slate-500 dark:text-zinc-400">
                Select a customer conversation on the left to reply.
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Summary Cards */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5">
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">Pending Approvals</p>
              <p className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
                {pendingDepositsCount}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Approved Deposits
              </p>
              <p className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
                {completedCount}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
              <p className="text-xs font-semibold text-red-600 dark:text-red-400">Rejected</p>
              <p className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
                {rejectedCount}
              </p>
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
                onClick={() => setDepositFilter(tab)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  depositFilter === tab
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
                      <td
                        colSpan={7}
                        className="px-6 py-12 text-center text-sm text-slate-500 dark:text-zinc-400"
                      >
                        No {depositFilter.toLowerCase()} deposits found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
