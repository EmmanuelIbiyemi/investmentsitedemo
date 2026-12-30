import { useApp } from '../context/AppContext'

export default function Footer() {
  const { navigate, user } = useApp()

  return (
    <footer className="border-t border-slate-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 transition-colors">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand & About */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 text-white">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L3 5.5v2.2c3.1-1.1 6-1.5 9-1.5s5.9.4 9 1.5V5.5L12 2zm0 6.2c-2.2 0-4.3.3-6.2.8l1.6 2.1c1.4-.3 2.9-.5 4.6-.5s3.2.2 4.6.5l1.6-2.1c-1.9-.5-4-.8-6.2-.8zM10.7 11.8L12 22l1.3-10.2h-2.6z" />
                </svg>
              </div>
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                invest<span className="text-red-600">Tesla</span>
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              investTesla is a dedicated Tesla-only investment platform giving retail and institutional investors streamlined access to TSLA equity, Megapack energy yield, and autonomous AI infrastructure.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {['NASDAQ Feed', 'Stripe Rails', 'Plaid Verified', 'Fireblocks Custody', 'SOC 2 Type II'].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center rounded-md border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:text-zinc-400"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-zinc-400">
              <li>
                <button onClick={() => navigate('home')} className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => navigate('about')} className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer">
                  About investTesla
                </button>
              </li>
              <li>
                <button onClick={() => navigate('faq')} className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer">
                  FAQs
                </button>
              </li>
              <li>
                <button onClick={() => navigate('support')} className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer">
                  24/7 Support
                </button>
              </li>
              {/* <li>
                <button onClick={() => navigate('agent-reply')} className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer">
                  Staff Agent Reply Portal
                </button>
              </li> */}
              {/* <li>
                <button onClick={() => navigate('admin-approve')} className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer">
                  Deposit Approval Admin
                </button>
              </li> */}
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Investor Portal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-zinc-400">
              {user ? (
                <>
                  <li>
                    <button onClick={() => navigate('dashboard')} className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer">
                      Portfolio Dashboard
                    </button>
                  </li>
                  <li>
                    <button onClick={() => navigate('deposit')} className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer">
                      Deposit Funds
                    </button>
                  </li>
                  <li>
                    <button onClick={() => navigate('withdrawal')} className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer">
                      Payment & Withdrawals
                    </button>
                  </li>
                  <li>
                    <button onClick={() => navigate('transactions')} className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer">
                      Transaction History
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <button onClick={() => navigate('signin')} className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer">
                      Sign In
                    </button>
                  </li>
                  <li>
                    <button onClick={() => navigate('signup')} className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer">
                      Create Account ($500 Bonus)
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 dark:border-zinc-800 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-zinc-500">
          <p>© {new Date().getFullYear()} investTesla. All rights reserved. Independent Tesla-focused investment platform.</p>
          <p className="max-w-lg sm:text-right">
            Investing involves market risk. Simulated portfolio & welcome bonus experience for demonstration.
          </p>
        </div>
      </div>
    </footer>
  )
}
