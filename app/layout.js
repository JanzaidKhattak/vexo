import { Toaster } from 'react-hot-toast'
import './globals.css'

export const metadata = {
  title: 'VEXO — Verified Exchange Online | Attock',
  description: 'Buy and sell anything in Attock. Mobiles, Cars, Motorcycles, Electronics, Furniture and more.',
  keywords: 'attock, buy sell, olx attock, vexo, classified ads attock pakistan',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '14px',
              borderRadius: '12px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
            },
            success: {
              iconTheme: { primary: '#10B981', secondary: '#fff' },
            },
            error: {
              iconTheme: { primary: '#EF4444', secondary: '#fff' },
            },
          }}
        />
      </body>
    </html>
  )
}