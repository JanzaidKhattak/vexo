import { AuthProvider } from '../../src/context/AuthContext'
import { LocationProvider } from '../../src/context/LocationContext'

export default function AuthLayout({ children }) {
  return (
    <AuthProvider>
      <LocationProvider>
        {children}
      </LocationProvider>
    </AuthProvider>
  )
}