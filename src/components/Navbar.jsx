import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const { theme, toggleTheme, currentPage, navigate, user, signout } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)

  const publicLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'faq', label: 'FAQs' },
    { id: 'support', label: 'Support' },
  ]

  const isAgent = user?.role === 'agent'
  const isApprovalAdmin = user?.role === 'approval_admin'

  const userLinks = isAgent
    ? [{ id: 'agent-reply', label: 'Support Reply Desk' }]
    : isApprovalAdmin
      ? [{ id: 'admin-approve', label: 'Deposit Approvals' }]
      : [
          { id: 'dashboard', label: 'Dashboard' },
          { id: 'deposit', label: 'Deposit' },
          { id: 'withdrawal', label: 'Payment / Withdraw' },
          { id: 'transactions', label: 'Transactions' },
        ]

  const handleNav = (page) => {
    navigate(page)
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-zinc-800/80 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          onClick={() => handleNav(user ? 'dashboard' : 'home')}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-600 text-white shadow-md shadow-red-600/25 group-hover:bg-red-500 transition-colors">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L3 5.5v2.2c3.1-1.1 6-1.5 9-1.5s5.9.4 9 1.5V5.5L12 2zm0 6.2c-2.2 0-4.3.3-6.2.8l1.6 2.1c1.4-.3 2.9-.5 4.6-.5s3.2.2 4.6.5l1.6-2.1c-1.9-.5-4-.8-6.2-.8zM10.7 11.8L12 22l1.3-10.2h-2.6z" />
            </svg>
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              invest<span className="text-red-600">Tesla</span>
            </span>
            <span className="hidden sm:block text-[10px] font-medium uppercase tracking-widest text-slate-500 dark:text-zinc-400">
              TSLA Dedicated Capital
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {publicLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === item.id
                  ? 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-900'
              }`}
            >
              {item.label}
            </button>
          ))}

          {user && (
            <>
              <div className="mx-2 h-5 w-px bg-slate-200 dark:bg-zinc-800" />
              {userLinks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    currentPage === item.id
                      ? 'bg-red-600 text-white shadow-sm shadow-red-600/20'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-zinc-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </>
          )}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {/* Dark/Light Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark and light mode"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-100/70 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <svg className="h-4 w-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="h-4 w-4 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {user ? (
            <div className="hidden sm:flex items-center gap-2.5">
              {!isAgent && !isApprovalAdmin && (
                <button
                  onClick={() => handleNav('dashboard')}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-zinc-200 cursor-pointer"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>${Number(user.balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </button>
              )}
              <button
                onClick={signout}
                className="rounded-lg border border-slate-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-900 transition-colors cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => handleNav('signin')}
                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                Sign In
              </button>
              <button
                onClick={() => handleNav('signup')}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-red-600/25 hover:bg-red-500 transition-colors cursor-pointer"
              >
                Get $500 Bonus
              </button>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 cursor-pointer"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 space-y-1">
          {publicLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                currentPage === item.id
                  ? 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400'
                  : 'text-slate-700 dark:text-zinc-300'
              }`}
            >
              {item.label}
            </button>
          ))}

          {user ? (
            <>
              <div className="my-2 border-t border-slate-200 dark:border-zinc-800" />
              {userLinks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                    currentPage === item.id
                      ? 'bg-red-600 text-white'
                      : 'text-slate-700 dark:text-zinc-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 flex items-center justify-between px-3">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Balance: ${Number(user.balance).toFixed(2)}
                </span>
                <button
                  onClick={() => {
                    signout()
                    setMobileOpen(false)
                  }}
                  className="text-xs font-semibold text-red-600 dark:text-red-400"
                >
                  Sign Out
                </button>
              </div>
            </>
          ) : (
            <div className="pt-2 flex gap-2">
              <button
                onClick={() => handleNav('signin')}
                className="flex-1 rounded-lg border border-slate-200 dark:border-zinc-800 py-2 text-sm font-semibold text-slate-700 dark:text-zinc-200"
              >
                Sign In
              </button>
              <button
                onClick={() => handleNav('signup')}
                className="flex-1 rounded-lg bg-red-600 py-2 text-sm font-semibold text-white"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
