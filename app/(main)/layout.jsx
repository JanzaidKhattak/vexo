'use client'

import Navbar from '../../src/components/layout/Navbar'
import Footer from '../../src/components/layout/Footer'
import { AuthProvider, useAuth } from '../../src/context/AuthContext'
import { LocationProvider } from '../../src/context/LocationContext'

function MainLayoutInner({ children }) {
  const { user } = useAuth()
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar user={user} />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  )
}

export default function MainLayout({ children }) {
  return (
    <AuthProvider>
      <LocationProvider>
        <MainLayoutInner>
          {children}
        </MainLayoutInner>
      </LocationProvider>
    </AuthProvider>
  )
}