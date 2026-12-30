import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const AppContext = createContext(null)

const STORAGE_KEYS = {
  THEME: 'investtesla_theme',
  SESSION: 'investtesla_session',
  GUEST_CHAT_ID: 'investtesla_guest_chat_id',
}

export const SUPPORT_AGENT_EMAIL = 'support@investtesla.io'
export const APPROVAL_ADMIN_EMAIL = 'approve@investtesla.io'

const REMOTE_SERVER = (
  import.meta.env.VITE_SERVER_ENDPOINT ||
  import.meta.env.VITE_API_URL ||
  ''
).replace(/\/+$/, '')

async function fetchJson(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  })
  const data = await res.json()
  if (!res.ok && !data.error) {
    return { ok: false, error: 'Server request failed.', _status: res.status }
  }
  return { ...data, _status: res.status }
}

async function apiRequest(path, options = {}) {
  const isLocalhost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')

  // On Vercel/production: call same-origin /api/* (Vercel serverless function -> SERVER_ENDPOINT),
  // with fallback to direct REMOTE_SERVER if needed.
  // On localhost dev: try REMOTE_SERVER (Render) first, then fall back to local /api/* (localhost:3001).
  const targets = isLocalhost && REMOTE_SERVER
    ? [`${REMOTE_SERVER}${path}`, path, `http://localhost:3001${path}`]
    : REMOTE_SERVER
      ? [path, `${REMOTE_SERVER}${path}`]
      : [path]

  let lastError = null
  for (const target of targets) {
    try {
      const result = await fetchJson(target, options)
      if (result._status < 500) {
        return result
      }
      lastError = result.error || `Server error (${result._status})`
    } catch (err) {
      lastError = err?.message || 'Network error'
    }
  }

  return { ok: false, error: lastError || 'Unable to reach server.' }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME)
    if (saved === 'light' || saved === 'dark') return saved
    return 'dark'
  })

  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const savedSession = localStorage.getItem(STORAGE_KEYS.SESSION)
      if (savedSession) {
        const parsed = JSON.parse(savedSession)
        if (parsed?.role === 'agent') return 'agent-reply'
        if (parsed?.role === 'approval_admin') return 'admin-approve'
        return 'dashboard'
      }
    } catch {
      // ignore
    }
    if (window.location.hash === '#agent-portal') return 'agent-reply'
    if (window.location.hash === '#admin-approve') return 'admin-approve'
    return 'home'
  })

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SESSION)
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const [transactions, setTransactions] = useState([])
  const [chatThreads, setChatThreads] = useState([])
  const [customerThread, setCustomerThread] = useState(null)
  const [adminDeposits, setAdminDeposits] = useState([])

  const [guestChatId] = useState(() => {
    const existing = localStorage.getItem(STORAGE_KEYS.GUEST_CHAT_ID)
    if (existing) return existing
    const created = `guest-${Math.random().toString(36).substring(2, 8)}`
    localStorage.setItem(STORAGE_KEYS.GUEST_CHAT_ID, created)
    return created
  })

  const [showWelcomeModal, setShowWelcomeModal] = useState(false)
  const [withdrawPreset, setWithdrawPreset] = useState('')
  const [chatOpen, setChatOpen] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem(STORAGE_KEYS.THEME, theme)
  }, [theme])

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user))
    } else {
      localStorage.removeItem(STORAGE_KEYS.SESSION)
    }
  }, [user])

  // Sync user balance & transactions from server on mount/session change + poll every 4s for approval updates
  useEffect(() => {
    if (!user?.email || user?.role === 'agent' || user?.role === 'approval_admin') return
    let active = true
    const syncUser = () => {
      apiRequest(`/api/user/sync?email=${encodeURIComponent(user.email)}`)
        .then((data) => {
          if (!active || !data?.ok) return
          setUser(data.user)
          setTransactions(data.transactions || [])
        })
        .catch(() => {})
    }
    syncUser()
    const interval = setInterval(syncUser, 4000)
    return () => {
      active = false
      clearInterval(interval)
    }
  }, [user?.email, user?.role])

  const userRole = user?.role
  const userEmail = user?.email
  const activeChatThreadId = user ? user.email : guestChatId

  const refreshAdminDeposits = useCallback(async () => {
    if (userRole !== 'approval_admin' || !userEmail) return
    try {
      const data = await apiRequest(
        `/api/admin/deposits?adminEmail=${encodeURIComponent(userEmail)}`
      )
      if (data?.ok) {
        setAdminDeposits(data.deposits || [])
      }
    } catch {
      // ignore transient polling error
    }
  }, [userRole, userEmail])

  useEffect(() => {
    if (userRole !== 'approval_admin') return
    const t = setTimeout(() => {
      refreshAdminDeposits()
    }, 0)
    const interval = setInterval(refreshAdminDeposits, 2500)
    return () => {
      clearTimeout(t)
      clearInterval(interval)
    }
  }, [userRole, refreshAdminDeposits])

  const refreshChats = useCallback(async () => {
    try {
      if (userRole === 'agent') {
        const data = await apiRequest('/api/chats?role=agent')
        if (data?.ok) {
          setChatThreads(data.threads || [])
        }
      } else {
        const data = await apiRequest(
          `/api/chats?threadId=${encodeURIComponent(activeChatThreadId)}`
        )
        if (data?.ok) {
          setCustomerThread(data.thread || null)
        }
      }
    } catch {
      // ignore transient network errors during polling
    }
  }, [userRole, activeChatThreadId])

  // Poll server every 2.5s when agent is on Support Desk or customer has chat open
  useEffect(() => {
    const shouldPoll = user?.role === 'agent' || chatOpen || currentPage === 'agent-reply'
    if (!shouldPoll) return

    const initialTimer = setTimeout(() => {
      refreshChats()
    }, 0)
    const interval = setInterval(refreshChats, 2500)
    return () => {
      clearTimeout(initialTimer)
      clearInterval(interval)
    }
  }, [user?.role, chatOpen, currentPage, refreshChats])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const navigate = (page, options = {}) => {
    if (options.withdrawAmount !== undefined) {
      setWithdrawPreset(String(options.withdrawAmount))
    }
    if (page === 'agent-reply') {
      window.location.hash = 'agent-portal'
    } else if (page === 'admin-approve') {
      window.location.hash = 'admin-approve'
    } else if (window.location.hash === '#agent-portal' || window.location.hash === '#admin-approve') {
      window.history.replaceState(null, '', window.location.pathname)
    }
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const signup = async ({ name, email, password }) => {
    try {
      const res = await apiRequest('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      })
      if (!res.ok) return { ok: false, error: res.error || 'Could not create account.' }

      setUser(res.user)
      setTransactions(res.transactions || [])
      setShowWelcomeModal(true)
      navigate('dashboard')
      return { ok: true }
    } catch {
      return { ok: false, error: 'Unable to reach server. Please try again.' }
    }
  }

  const signin = async ({ email, password }) => {
    try {
      const res = await apiRequest('/api/auth/signin', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      if (!res.ok) return { ok: false, error: res.error || 'Invalid credentials.' }

      setUser(res.user)
      if (res.user.role === 'agent') {
        setTransactions([])
        setShowWelcomeModal(false)
        navigate('agent-reply')
        return { ok: true, role: 'agent' }
      }
      if (res.user.role === 'approval_admin') {
        setTransactions([])
        setShowWelcomeModal(false)
        navigate('admin-approve')
        return { ok: true, role: 'approval_admin' }
      }

      setTransactions(res.transactions || [])
      setShowWelcomeModal(true)
      navigate('dashboard')
      return { ok: true, role: 'investor' }
    } catch {
      return { ok: false, error: 'Unable to reach server. Please try again.' }
    }
  }

  const demoSignin = async () => {
    try {
      const res = await apiRequest('/api/auth/demo', { method: 'POST' })
      if (!res.ok) return
      setUser(res.user)
      setTransactions(res.transactions || [])
      setShowWelcomeModal(true)
      navigate('dashboard')
    } catch {
      // ignore
    }
  }

  const signout = () => {
    setUser(null)
    setTransactions([])
    setShowWelcomeModal(false)
    navigate('home')
  }

  const hasDeposited = transactions.some(
    (t) => t.type === 'deposit' && t.status === 'Completed'
  )

  const depositFunds = async ({ amount, method = 'Bitcoin (BTC)', details }) => {
    if (!user) return { ok: false, error: 'Please sign in first.' }
    try {
      const res = await apiRequest('/api/transactions/deposit', {
        method: 'POST',
        body: JSON.stringify({ email: user.email, amount, method, details }),
      })
      if (!res.ok) return { ok: false, error: res.error }
      setUser(res.user)
      setTransactions(res.transactions || [])
      return { ok: true, transaction: res.transaction }
    } catch {
      return { ok: false, error: 'Unable to reach server.' }
    }
  }

  const withdrawFunds = async ({ amount, method, destination }) => {
    if (!user) return { ok: false, error: 'Please sign in first.' }
    try {
      const res = await apiRequest('/api/transactions/withdraw', {
        method: 'POST',
        body: JSON.stringify({ email: user.email, amount, method, destination }),
      })
      if (!res.ok) return { ok: false, error: res.error }
      setUser(res.user)
      setTransactions(res.transactions || [])
      setWithdrawPreset('')
      return { ok: true, transaction: res.transaction }
    } catch {
      return { ok: false, error: 'Unable to reach server.' }
    }
  }

  const investInPlan = async ({ planName, amount }) => {
    if (!user) return { ok: false, error: 'Please sign in first.' }
    try {
      const res = await apiRequest('/api/transactions/invest', {
        method: 'POST',
        body: JSON.stringify({ email: user.email, planName, amount }),
      })
      if (!res.ok) return { ok: false, error: res.error }
      setUser(res.user)
      setTransactions(res.transactions || [])
      return { ok: true, transaction: res.transaction }
    } catch {
      return { ok: false, error: 'Unable to reach server.' }
    }
  }

  const activeChatThread = customerThread || {
    id: activeChatThreadId,
    customerName: user ? user.name : 'Visitor',
    customerEmail: user ? user.email : 'Guest Session',
    unreadByAgent: 0,
    messages: [
      {
        id: 'MSG-WELCOME',
        sender: 'agent',
        senderName: 'investTesla Support',
        text: 'Hello! Welcome to investTesla Customer Care. How can we help you with your Tesla investments, BTC deposit, or $500 welcome bonus?',
        timestamp: new Date().toISOString(),
      },
    ],
  }

  const sendCustomerMessage = async (text) => {
    const trimmed = text.trim()
    if (!trimmed) return

    try {
      const res = await apiRequest('/api/chats/message', {
        method: 'POST',
        body: JSON.stringify({
          threadId: activeChatThreadId,
          customerName: user ? user.name : 'Visitor',
          customerEmail: user ? user.email : 'Guest Session',
          text: trimmed,
        }),
      })
      if (res?.ok && res.thread) {
        setCustomerThread(res.thread)
      }
    } catch {
      // ignore
    }
  }

  const sendAgentReply = async (threadId, text) => {
    const trimmed = text.trim()
    if (!trimmed || user?.role !== 'agent') return

    try {
      const res = await apiRequest('/api/chats/reply', {
        method: 'POST',
        body: JSON.stringify({
          threadId,
          agentEmail: user.email,
          agentName: user.name || 'investTesla Support',
          text: trimmed,
        }),
      })
      if (res?.ok && res.thread) {
        setChatThreads((prev) =>
          prev.map((t) => (t.id === threadId ? res.thread : t))
        )
      }
    } catch {
      // ignore
    }
  }

  const markThreadReadByAgent = async (threadId) => {
    setChatThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, unreadByAgent: 0 } : t))
    )
    try {
      await apiRequest('/api/chats/read', {
        method: 'POST',
        body: JSON.stringify({ threadId }),
      })
    } catch {
      // ignore
    }
  }

  const approveDeposit = async (transactionId) => {
    if (user?.role !== 'approval_admin') return { ok: false, error: 'Unauthorized' }
    try {
      const res = await apiRequest('/api/admin/deposits/approve', {
        method: 'POST',
        body: JSON.stringify({ adminEmail: user.email, transactionId }),
      })
      if (res?.ok) {
        setAdminDeposits(res.deposits || [])
      }
      return res
    } catch {
      return { ok: false, error: 'Unable to reach server.' }
    }
  }

  const rejectDeposit = async (transactionId) => {
    if (user?.role !== 'approval_admin') return { ok: false, error: 'Unauthorized' }
    try {
      const res = await apiRequest('/api/admin/deposits/reject', {
        method: 'POST',
        body: JSON.stringify({ adminEmail: user.email, transactionId }),
      })
      if (res?.ok) {
        setAdminDeposits(res.deposits || [])
      }
      return res
    } catch {
      return { ok: false, error: 'Unable to reach server.' }
    }
  }

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        currentPage,
        navigate,
        user,
        signup,
        signin,
        demoSignin,
        signout,
        transactions,
        hasDeposited,
        depositFunds,
        withdrawFunds,
        investInPlan,
        showWelcomeModal,
        setShowWelcomeModal,
        withdrawPreset,
        setWithdrawPreset,
        chatOpen,
        setChatOpen,
        activeChatThread,
        chatThreads,
        sendCustomerMessage,
        sendAgentReply,
        markThreadReadByAgent,
        refreshChats,
        adminDeposits,
        refreshAdminDeposits,
        approveDeposit,
        rejectDeposit,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
