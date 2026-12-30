import { AppProvider, useApp } from './context/AppContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WelcomeBonusModal from './components/WelcomeBonusModal'
import HomePage from './home/homepage'
import About from './home/about'
import FAQs from './home/fqs'
import Support from './home/support'
import Dashboard from './home/dashboard'
import SignIn from './auth/signin'
import SignUp from './auth/signup'
import Deposit from './transactions/deposit'
import Withdrawal from './transactions/withdrawal'
import Transactions from './transactions/transactions'
import Chatbot from './home/chatbot'
import ReplyPortal from './chatreply/reply'
import AdminApprove from './payments/admin_approve'

function AppRouter() {
  const { currentPage, user } = useApp()

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'about':
        return <About />
      case 'faq':
        return <FAQs />
      case 'support':
        return <Support />
      case 'signin':
        return user ? <Dashboard /> : <SignIn />
      case 'signup':
        return user ? <Dashboard /> : <SignUp />
      case 'dashboard':
        return user ? <Dashboard /> : <SignIn />
      case 'deposit':
        return user ? <Deposit /> : <SignIn />
      case 'withdrawal':
        return user ? <Withdrawal /> : <SignIn />
      case 'transactions':
        return user ? <Transactions /> : <SignIn />
      case 'agent-reply':
        return <ReplyPortal />
      case 'admin-approve':
        return <AdminApprove />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-200">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <WelcomeBonusModal />
      <Chatbot />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  )
}
