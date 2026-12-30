import { useState } from 'react'
import { SUPPORT_AGENT_EMAIL, useApp } from '../context/AppContext'

export default function SignIn() {
  const { signin, demoSignin, navigate } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password) {
      setError('Please enter both your email and password.')
      return
    }
    const res = await signin({ email, password })
    if (!res.ok) {
      setError(res.error)
    }
  }

  return (
    <section className="mx-auto flex min-h-[calc(100vh-140px)] max-w-6xl items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl md:grid-cols-2">
        {/* Left Promo Panel */}
        <div className="relative flex flex-col justify-between bg-zinc-950 p-8 text-white">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-red-600/25 via-transparent to-zinc-900/90" />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600/20 px-3 py-1 text-xs font-semibold text-red-400 ring-1 ring-red-500/30">
              TSLA Investor Portal
            </span>
            <h1 className="mt-5 text-3xl font-bold tracking-tight">
              Welcome back to <span className="text-red-500">investTesla</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Sign in to track your Tesla portfolio, claim your <span className="font-semibold text-emerald-400">$500.00 Welcome Bonus</span>, and manage deposits or withdrawals anytime.
            </p>
          </div>

          <div className="relative z-10 mt-8 space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400">Welcome Bonus</span>
              <span className="font-semibold text-emerald-400">+$500.00 Instant</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400">Focus Asset</span>
              <span className="font-semibold text-white">Tesla (TSLA) Only</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400">Withdrawal Routing</span>
              <span className="font-semibold text-white">Bank, Card, USDC, PayPal</span>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Sign In</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
            Access your investTesla dashboard and transactions.
          </p>

          {error && (
            <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-600 dark:text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 pr-16 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-red-600 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/25 hover:bg-red-500 transition-colors cursor-pointer"
            >
              Sign In & Claim $500 Bonus
            </button>
          </form>

          <div className="mt-4 space-y-2">
            <button
              type="button"
              onClick={demoSignin}
              className="w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-100/70 dark:bg-zinc-800/60 py-2.5 text-xs font-semibold text-slate-800 dark:text-zinc-200 hover:bg-slate-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Quick Demo Investor Sign In (Instant $500 Bonus)
            </button>
            <button
              type="button"
              onClick={() => {
                setEmail(SUPPORT_AGENT_EMAIL)
                setPassword('TeslaCare123!')
                setError('')
              }}
              className="w-full rounded-xl border border-slate-200 dark:border-zinc-800 py-2 text-[11px] font-medium text-slate-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
            >
              Fill Dedicated Support Agent Email ({SUPPORT_AGENT_EMAIL})
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-slate-600 dark:text-zinc-400">
            New to investTesla?{' '}
            <button
              type="button"
              onClick={() => navigate('signup')}
              className="font-semibold text-red-600 hover:text-red-500 dark:text-red-400 cursor-pointer"
            >
              Create an account
            </button>
          </p>
        </div>
      </div>
    </section>
  )
}
