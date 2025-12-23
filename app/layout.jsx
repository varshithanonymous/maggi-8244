import './globals.css'

export const metadata = {
  title: 'Maggi - Complete Guide',
  description: 'Comprehensive guide and insights about maggi',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  )
}