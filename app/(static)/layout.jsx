'use client'

import Navbar from '../../src/components/layout/Navbar'
import Footer from '../../src/components/layout/Footer'
import { AuthProvider } from '../../src/context/AuthContext'
import { LocationProvider } from '../../src/context/LocationContext'

export default function StaticLayout({ children }) {
  return (
    <AuthProvider>
      <LocationProvider>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1, background: 'var(--bg-secondary)' }}>
            {children}
          </main>
          <Footer />
        </div>
      </LocationProvider>
    </AuthProvider>
  )
}