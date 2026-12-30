import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function Support() {
  const { setChatOpen } = useApp()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('Welcome Bonus & Withdrawals')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2 space-y-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">
            24/7 Investor Support
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            How can we help?
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
            Have questions about your $500 welcome bonus, payment routing, or Tesla investment plans? Reach out to our dedicated specialist team.
          </p>

          <div className="space-y-3 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 text-sm">
            <div>
              <p className="text-xs text-slate-500 dark:text-zinc-400">Email Desk</p>
              <p className="font-semibold text-slate-900 dark:text-white">support@investtesla.io</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-zinc-400">Average Response Time</p>
              <p className="font-semibold text-emerald-600 dark:text-emerald-400">Under 10 minutes</p>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="mt-2 w-full rounded-xl bg-red-600 py-2.5 text-xs font-semibold text-white hover:bg-red-500 transition-colors cursor-pointer"
            >
              Open Live Support Chatbot
            </button>
          </div>
        </div>

        <div className="md:col-span-3 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500 text-xl font-bold">
                ✓
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Support Ticket Received</h2>
              <p className="text-sm text-slate-600 dark:text-zinc-400">
                Thank you for contacting investTesla. Our support team will reply to your email shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-red-500 cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                  Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
                >
                  <option>Welcome Bonus & Withdrawals</option>
                  <option>Deposits & Payment Methods</option>
                  <option>TSLA Investment Plans</option>
                  <option>Account Security</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe how we can assist you..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-red-600 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/25 hover:bg-red-500 transition-colors cursor-pointer"
              >
                Submit Support Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
