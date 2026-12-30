import { useState } from 'react'
import { SUPPORT_AGENT_EMAIL, useApp } from '../context/AppContext'

const CANNED_REPLIES = [
  'Hello! To unlock withdrawals, please complete a Bitcoin (BTC) deposit on the Deposit page.',
  'Your $500.00 Welcome Bonus is active in your account balance!',
  'We have received your BTC transaction hash and your account is being updated.',
]

export default function ReplyPortal() {
  const {
    user,
    signout,
    chatThreads,
    sendAgentReply,
    markThreadReadByAgent,
    navigate,
  } = useApp()

  const [selectedThreadId, setSelectedThreadId] = useState(null)
  const [replyText, setReplyText] = useState('')

  const isAgent = user?.role === 'agent' || user?.email === SUPPORT_AGENT_EMAIL

  const activeThread =
    chatThreads.find((t) => t.id === selectedThreadId) || chatThreads[0] || null

  const handleSendReply = (e) => {
    e.preventDefault()
    if (!activeThread || !replyText.trim()) return
    sendAgentReply(activeThread.id, replyText)
    setReplyText('')
  }

  if (!isAgent) {
    return (
      <section className="mx-auto flex min-h-[calc(100vh-140px)] max-w-md items-center justify-center px-4 py-12">
        <div className="w-full rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 text-center shadow-xl space-y-4">
          <span className="inline-flex items-center rounded-full bg-red-600/15 px-3 py-1 text-xs font-semibold text-red-600 dark:text-red-400">
            Customer Care Access Required
          </span>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Support Reply Portal
          </h1>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
            Please sign in on the standard Sign In page using the dedicated support email (
            <span className="font-mono font-semibold text-slate-900 dark:text-zinc-200">{SUPPORT_AGENT_EMAIL}</span>
            ) to view and reply to customer care messages.
          </p>
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => navigate('signin')}
              className="w-full rounded-xl bg-red-600 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/25 hover:bg-red-500 transition-colors cursor-pointer"
            >
              Go to Sign In →
            </button>
            <button
              onClick={() => navigate('home')}
              className="w-full rounded-xl border border-slate-300 dark:border-zinc-700 py-2.5 text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Live Customer Care Desk
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            Support Reply Portal
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Signed in as <span className="font-semibold text-slate-800 dark:text-zinc-200">{user.email}</span>
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigate('home')}
            className="rounded-xl border border-slate-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            View Main Site
          </button>
          <button
            onClick={signout}
            className="rounded-xl border border-red-300 dark:border-red-900/60 px-4 py-2 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="grid min-h-[520px] overflow-hidden rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm md:grid-cols-3">
        {/* Left: Customer Threads */}
        <div className="border-b md:border-b-0 md:border-r border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-950/60 p-4 space-y-2">
          <h2 className="px-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
            Customer Conversations ({chatThreads.length})
          </h2>

          {chatThreads.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-zinc-800 p-6 text-center text-xs text-slate-500 dark:text-zinc-400">
              No customer messages yet. Open the Support Chat widget in another tab or on the main site and send a message!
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
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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
    </section>
  )
}
