import { createContext, useContext, useEffect, useState } from 'react'

const AppContext = createContext(null)

const STORAGE_KEYS = {
  THEME: 'investtesla_theme',
  USERS: 'investtesla_users',
  SESSION: 'investtesla_session',
  TRANSACTIONS: 'investtesla_transactions',
  CHAT_THREADS: 'investtesla_chat_threads',
  GUEST_CHAT_ID: 'investtesla_guest_chat_id',
}

export const SUPPORT_AGENT_EMAIL = 'support@investtesla.io'
const DEFAULT_AGENT_ACCOUNT = {
  id: 'AGENT-01',
  name: 'investTesla Support',
  email: SUPPORT_AGENT_EMAIL,
  password: 'TeslaCare123!',
  role: 'agent',
  balance: 0,
  investedBalance: 0,
  welcomeBonusClaimed: true,
  createdAt: '2026-01-01T00:00:00.000Z',
}

function generateId(prefix = 'TXN') {
  const rand = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `${prefix}-${rand}`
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
        return 'dashboard'
      }
    } catch {
      // ignore
    }
    if (window.location.hash === '#agent-portal') return 'agent-reply'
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

  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [chatThreads, setChatThreads] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CHAT_THREADS)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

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

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CHAT_THREADS, JSON.stringify(chatThreads))
  }, [chatThreads])

  // Real-time cross-tab sync for support chat & replies
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEYS.CHAT_THREADS && e.newValue) {
        try {
          setChatThreads(JSON.parse(e.newValue))
        } catch {
          // ignore malformed storage
        }
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const navigate = (page, options = {}) => {
    if (options.withdrawAmount !== undefined) {
      setWithdrawPreset(String(options.withdrawAmount))
    }
    if (page === 'agent-reply') {
      window.location.hash = 'agent-portal'
    } else if (window.location.hash === '#agent-portal') {
      window.history.replaceState(null, '', window.location.pathname)
    }
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const getStoredUsers = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USERS)
      const parsed = raw ? JSON.parse(raw) : []
      if (!parsed.some((u) => u.email === SUPPORT_AGENT_EMAIL)) {
        return [DEFAULT_AGENT_ACCOUNT, ...parsed]
      }
      return parsed
    } catch {
      return [DEFAULT_AGENT_ACCOUNT]
    }
  }

  const saveStoredUsers = (usersList) => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(usersList))
  }

  const ensureWelcomeBonus = (account) => {
    const userTxns = transactions.filter((t) => t.userEmail === account.email)
    const hasBonus = userTxns.some((t) => t.type === 'bonus')

    if (!account.welcomeBonusClaimed && !hasBonus) {
      const bonusTxn = {
        id: generateId('BON'),
        userEmail: account.email,
        type: 'bonus',
        title: 'investTesla Welcome Bonus',
        method: 'Platform Credit',
        amount: 500,
        status: 'Completed',
        date: new Date().toISOString(),
        reference: 'WELCOME-500',
      }
      const updatedUser = {
        ...account,
        balance: Number(account.balance || 0) + 500,
        welcomeBonusClaimed: true,
      }
      setTransactions((prev) => [bonusTxn, ...prev])
      return updatedUser
    }
    return account
  }

  const signup = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const users = getStoredUsers()
    if (users.some((u) => u.email === normalizedEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please sign in.' }
    }

    const newUser = {
      id: generateId('USR'),
      name: name.trim(),
      email: normalizedEmail,
      password,
      balance: 0,
      investedBalance: 0,
      welcomeBonusClaimed: false,
      createdAt: new Date().toISOString(),
    }

    const creditedUser = ensureWelcomeBonus(newUser)
    saveStoredUsers([...users, creditedUser])
    setUser(creditedUser)
    setShowWelcomeModal(true)
    navigate('dashboard')
    return { ok: true }
  }

  const signin = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const users = getStoredUsers()
    const found = users.find((u) => u.email === normalizedEmail && u.password === password)
    if (!found) {
      return { ok: false, error: 'Invalid email or password. Try again or create a new account.' }
    }

    if (found.email === SUPPORT_AGENT_EMAIL || found.role === 'agent') {
      const agentAccount = { ...found, role: 'agent' }
      setUser(agentAccount)
      setShowWelcomeModal(false)
      navigate('agent-reply')
      return { ok: true, role: 'agent' }
    }

    const creditedUser = ensureWelcomeBonus(found)
    const updatedUsers = users.map((u) => (u.email === creditedUser.email ? creditedUser : u))
    saveStoredUsers(updatedUsers)
    setUser(creditedUser)
    setShowWelcomeModal(true)
    navigate('dashboard')
    return { ok: true, role: 'investor' }
  }

  const demoSignin = () => {
    const demoEmail = 'elon.investor@investtesla.io'
    const users = getStoredUsers()
    let demoUser = users.find((u) => u.email === demoEmail)

    if (!demoUser) {
      demoUser = {
        id: 'USR-DEMO01',
        name: 'Alex Mercer',
        email: demoEmail,
        password: 'DemoUser123!',
        balance: 0,
        investedBalance: 1250,
        welcomeBonusClaimed: false,
        createdAt: new Date().toISOString(),
      }
      const credited = ensureWelcomeBonus(demoUser)
      saveStoredUsers([...users, credited])
      demoUser = credited
    } else {
      demoUser = ensureWelcomeBonus(demoUser)
      saveStoredUsers(users.map((u) => (u.email === demoUser.email ? demoUser : u)))
    }

    setUser(demoUser)
    setShowWelcomeModal(true)
    navigate('dashboard')
  }

  const signout = () => {
    setUser(null)
    setShowWelcomeModal(false)
    navigate('home')
  }

  const syncUserUpdate = (updatedUser) => {
    setUser(updatedUser)
    const users = getStoredUsers()
    saveStoredUsers(users.map((u) => (u.email === updatedUser.email ? updatedUser : u)))
  }

  const userTransactions = user
    ? transactions.filter((t) => t.userEmail === user.email)
    : []

  const hasDeposited = userTransactions.some(
    (t) => t.type === 'deposit' && t.status === 'Completed'
  )

  const depositFunds = ({ amount, method = 'Bitcoin (BTC)', details }) => {
    if (!user) return { ok: false, error: 'Please sign in first.' }
    const numAmount = Number(amount)
    if (!numAmount || numAmount <= 0) {
      return { ok: false, error: 'Enter a valid deposit amount.' }
    }

    const txn = {
      id: generateId('DEP'),
      userEmail: user.email,
      type: 'deposit',
      title: `Crypto Deposit (${method})`,
      method,
      details,
      amount: numAmount,
      status: 'Completed',
      date: new Date().toISOString(),
      reference: generateId('BTC'),
    }

    const updatedUser = {
      ...user,
      balance: Number((Number(user.balance) + numAmount).toFixed(2)),
    }
    setTransactions((prev) => [txn, ...prev])
    syncUserUpdate(updatedUser)
    return { ok: true, transaction: txn }
  }

  const withdrawFunds = ({ amount, method, destination }) => {
    if (!user) return { ok: false, error: 'Please sign in first.' }
    if (!hasDeposited) {
      return {
        ok: false,
        error: 'You must complete at least one Crypto (BTC) deposit before making a withdrawal.',
      }
    }
    const numAmount = Number(amount)
    if (!numAmount || numAmount <= 0) {
      return { ok: false, error: 'Enter a valid withdrawal amount.' }
    }
    if (numAmount > Number(user.balance)) {
      return { ok: false, error: 'Insufficient available balance for this withdrawal.' }
    }

    const txn = {
      id: generateId('WDR'),
      userEmail: user.email,
      type: 'withdrawal',
      title: `Withdrawal to ${method}`,
      method,
      details: destination,
      amount: -numAmount,
      status: 'Processing',
      date: new Date().toISOString(),
      reference: generateId('PAY'),
    }

    const updatedUser = {
      ...user,
      balance: Number((Number(user.balance) - numAmount).toFixed(2)),
    }
    setTransactions((prev) => [txn, ...prev])
    syncUserUpdate(updatedUser)
    setWithdrawPreset('')
    return { ok: true, transaction: txn }
  }

  const investInPlan = ({ planName, amount }) => {
    if (!user) return { ok: false, error: 'Please sign in first.' }
    const numAmount = Number(amount)
    if (!numAmount || numAmount <= 0) {
      return { ok: false, error: 'Enter a valid investment amount.' }
    }
    if (numAmount > Number(user.balance)) {
      return { ok: false, error: 'Insufficient available balance. Please deposit funds first.' }
    }

    const txn = {
      id: generateId('INV'),
      userEmail: user.email,
      type: 'investment',
      title: `Invested in ${planName}`,
      method: 'Tesla Portfolio',
      amount: -numAmount,
      status: 'Completed',
      date: new Date().toISOString(),
      reference: generateId('TSLA'),
    }

    const updatedUser = {
      ...user,
      balance: Number((Number(user.balance) - numAmount).toFixed(2)),
      investedBalance: Number((Number(user.investedBalance || 0) + numAmount).toFixed(2)),
    }
    setTransactions((prev) => [txn, ...prev])
    syncUserUpdate(updatedUser)
    return { ok: true, transaction: txn }
  }

  // Support Chat & Agent Reply functions
  const activeChatThreadId = user ? user.email : guestChatId

  const activeChatThread = chatThreads.find((t) => t.id === activeChatThreadId) || {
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

  const sendCustomerMessage = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return

    const newMsg = {
      id: generateId('MSG'),
      sender: 'customer',
      senderName: user ? user.name : 'Visitor',
      text: trimmed,
      timestamp: new Date().toISOString(),
    }

    setChatThreads((prev) => {
      const exists = prev.find((t) => t.id === activeChatThreadId)
      if (exists) {
        return prev.map((t) =>
          t.id === activeChatThreadId
            ? {
                ...t,
                customerName: user ? user.name : t.customerName,
                customerEmail: user ? user.email : t.customerEmail,
                unreadByAgent: (t.unreadByAgent || 0) + 1,
                updatedAt: new Date().toISOString(),
                messages: [...t.messages, newMsg],
              }
            : t
        )
      }
      return [
        {
          id: activeChatThreadId,
          customerName: user ? user.name : 'Visitor',
          customerEmail: user ? user.email : 'Guest Session',
          unreadByAgent: 1,
          updatedAt: new Date().toISOString(),
          messages: [...activeChatThread.messages, newMsg],
        },
        ...prev,
      ]
    })
  }

  const sendAgentReply = (threadId, text) => {
    const trimmed = text.trim()
    if (!trimmed || user?.role !== 'agent') return

    const replyMsg = {
      id: generateId('MSG'),
      sender: 'agent',
      senderName: user.name || 'investTesla Support',
      text: trimmed,
      timestamp: new Date().toISOString(),
    }

    setChatThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              unreadByAgent: 0,
              updatedAt: new Date().toISOString(),
              messages: [...t.messages, replyMsg],
            }
          : t
      )
    )
  }

  const markThreadReadByAgent = (threadId) => {
    setChatThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, unreadByAgent: 0 } : t))
    )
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
        transactions: userTransactions,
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
