import { useState } from 'react'
import { useApp } from '../context/AppContext'
import btcQrImg from '../assets/btc-qr.jpg'

const BTC_WALLET_ADDRESS = 'bc1quhrj3wzgh3qpv3sal7d67vw44rmut36s6cpm0n'

export default function Deposit() {
  const { user, depositFunds, navigate } = useApp()
  const [amount, setAmount] = useState('250')
  const [txHash, setTxHash] = useState('')
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState({ type: '', text: '' })

  if (!user) return null

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BTC_WALLET_ADDRESS)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: '', text: '' })
    const res = await depositFunds({
      amount,
      method: 'Bitcoin (BTC)',
      details: txHash.trim() ? `BTC TXID: ${txHash.trim()}` : `BTC Deposit to ${BTC_WALLET_ADDRESS.slice(0, 12)}...`,
    })
    if (!res.ok) {
      setStatus({ type: 'error', text: res.error })
    } else {
      setStatus({
        type: 'success',
        text: `Bitcoin (BTC) deposit of $${Number(amount).toFixed(2)} submitted and is Pending Admin Approval. Once approved, your balance will update and withdrawals will unlock.`,
      })
      setTxHash('')
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            Crypto-Only Funding (Bitcoin)
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Deposit Bitcoin (BTC)
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
            Deposits on investTesla are processed exclusively via Bitcoin (BTC). Making a deposit also unlocks withdrawals.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-right">
          <p className="text-[11px] text-slate-500 dark:text-zinc-400">Current Balance</p>
          <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
            ${Number(user.balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-5">
        {/* Left: BTC QR & Wallet Address */}
        <div className="md:col-span-2 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 flex flex-col items-center text-center shadow-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
            ₿ Bitcoin Network (BTC)
          </span>

          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 dark:border-zinc-700 bg-white p-2 shadow-sm">
            <img
              src={btcQrImg}
              alt="investTesla Bitcoin Deposit QR Code"
              className="h-52 w-52 object-contain"
            />
          </div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
            Official BTC Wallet Address
          </p>

          <div className="mt-2 w-full rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 p-3">
            <p className="break-all font-mono text-xs font-semibold text-slate-900 dark:text-zinc-100">
              {BTC_WALLET_ADDRESS}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="mt-3 w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-100 dark:bg-zinc-800 py-2 text-xs font-semibold text-slate-800 dark:text-zinc-200 hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
          >
            {copied ? '✓ Address Copied!' : 'Copy BTC Address'}
          </button>

          <p className="mt-3 text-[11px] leading-relaxed text-slate-500 dark:text-zinc-400">
            Send only Bitcoin (BTC) to this address. Sending other assets may result in permanent loss.
          </p>
        </div>

        {/* Right: Confirm Deposit Form */}
        <div className="md:col-span-3 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Confirm Your BTC Deposit</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
            After scanning the QR code or sending BTC to the wallet address, submit your deposit details below to credit your account.
          </p>

          {status.text && (
            <div
              className={`mt-4 rounded-xl px-4 py-3 text-xs font-medium ${
                status.type === 'error'
                  ? 'border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
                  : 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {status.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                Deposit Amount (USD Equivalent)
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {['100', '250', '500', '1000', '2500'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(preset)}
                    className="rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:border-red-500 cursor-pointer"
                  >
                    +${preset}
                  </button>
                ))}
              </div>
              <div className="relative mt-2.5">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">$</span>
                <input
                  type="number"
                  min="10"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 pl-8 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                Bitcoin Transaction Hash / TXID (Optional)
              </label>
              <input
                type="text"
                value={txHash}
                onChange={(e) => setTxHash(e.target.value)}
                placeholder="Paste your BTC transaction hash for faster verification"
                className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/25 hover:bg-red-500 transition-colors cursor-pointer"
              >
                Confirm BTC Deposit
              </button>
              <button
                type="button"
                onClick={() => navigate('withdrawal')}
                className="rounded-xl border border-slate-300 dark:border-zinc-700 px-5 py-3 text-sm font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Go to Withdrawals
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
