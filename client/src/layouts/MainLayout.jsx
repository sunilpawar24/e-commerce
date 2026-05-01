import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ChatBot from '../components/ChatBot'

/** Wraps every public + protected page with sticky Navbar and Footer */
export default function MainLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1, paddingTop: '6rem' }}>
        <Outlet />
      </main>
      <ChatBot />
      <Footer />
    </div>
  )
}

