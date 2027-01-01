import { useEffect, useRef, useState } from 'react'
import { useApp } from '../context/AppContext'

const QUICK_PROMPTS = [
  'How do I deposit BTC to unlock withdrawals?',
  'Where is my $500 welcome bonus?',
  'Can you check my transaction status?',
]

export default function Chatbot() {
  const {
    currentPage,
    chatOpen,
    setChatOpen,
    activeChatThread,
    sendCustomerMessage,
  } = useApp()

  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (chatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [chatOpen, activeChatThread.messages.length])

  // Hide customer widget when viewing the Admin Console
  if (currentPage === 'admin-home' || currentPage === 'agent-reply' || currentPage === 'admin-approve') {
    return null
  }

  const handleSend = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    sendCustomerMessage(input)
    setInput('')
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {chatOpen && (
        <div className="mb-3 flex h-[470px] w-[340px] sm:w-[380px] flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-zinc-950 px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-red-600 font-bold text-sm">
                T
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-zinc-950 bg-emerald-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold">investTesla Support</h3>
                <p className="text-[11px] text-emerald-400">Live Customer Care Online</p>
              </div>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              aria-label="Close support chat"
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 dark:bg-zinc-950/70">
            {activeChatThread.messages.map((msg) => {
              const isCustomer = msg.sender === 'customer'
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isCustomer ? 'items-end' : 'items-start'}`}
                >
                  <span className="mb-1 text-[10px] font-medium text-slate-400 dark:text-zinc-500">
                    {isCustomer ? 'You' : msg.senderName} •{' '}
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      isCustomer
                        ? 'bg-red-600 text-white rounded-br-sm'
                        : 'border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-200 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              )
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendCustomerMessage(q)}
                className="shrink-0 rounded-full border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-2.5 py-1 text-[10px] font-medium text-slate-700 dark:text-zinc-300 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Message support team..."
              className="flex-1 rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3.5 py-2 text-xs text-slate-900 dark:text-white focus:border-red-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-500 transition-colors cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="flex items-center gap-2.5 rounded-full bg-red-600 px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-red-600/30 hover:bg-red-500 transition-all cursor-pointer"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        <span>{chatOpen ? 'Close Chat' : 'Support Chat'}</span>
      </button>
    </div>
  )
}
