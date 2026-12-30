import { useState } from 'react'

const FAQS = [
  {
    q: 'How does the $500.00 Welcome Bonus work?',
    a: 'As soon as you create an account and sign in to investTesla, $500.00 is automatically credited to your available balance. You can allocate it to any Tesla investment plan or withdraw it directly by going to the Payment / Withdrawal section.',
  },
  {
    q: 'Can I withdraw my $500 welcome bonus right away?',
    a: 'Yes! From your welcome modal or dashboard, click "Withdraw $500 Bonus" to be routed directly to the Payment & Withdrawal section where you can choose Bank Transfer (ACH), Debit Card, USDC Crypto Wallet, or PayPal.',
  },
  {
    q: 'Why does investTesla focus only on Tesla?',
    a: 'By specializing exclusively in Tesla (TSLA), we provide tailored analytics, Megapack energy yield plans, and streamlined portfolio tracking without the noise of thousands of unrelated stocks.',
  },
  {
    q: 'Where can I see all my transactions?',
    a: 'Open the "Transactions" tab in the top navigation bar while signed in. You will see every welcome bonus, deposit, Tesla investment, and withdrawal with status badges and reference IDs.',
  },
  {
    q: 'Does investTesla support Dark and Light mode?',
    a: 'Yes. Use the sun/moon icon in the top-right corner of the navigation bar at any time to switch between Dark Mode and Light Mode.',
  },
]

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">
          Help Center
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400">
          Everything you need to know about investTesla, your $500 welcome bonus, and withdrawals.
        </p>
      </div>

      <div className="mt-10 space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div
              key={item.q}
              className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between px-6 py-4 text-left cursor-pointer"
              >
                <span className="text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
                  {item.q}
                </span>
                <span className="ml-4 text-lg font-bold text-red-600 dark:text-red-400">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 dark:border-zinc-800 px-6 py-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {item.a}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
