import "./globals.css";
import Navbar from './components/navbar/page'
import Footer from './components/footer/page'
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 ">
        <Navbar />        
        <main>{children}</main> 
        <Footer />        
      </body>
    </html>
  )
}
