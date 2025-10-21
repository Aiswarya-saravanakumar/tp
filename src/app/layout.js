import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: 'TravelPlanner',
  description: 'Plan your trips easily'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'Arial, sans-serif' }}>
        <Navbar />
        <main style={{ padding: '20px', minHeight: '80vh' }}>{children}</main>
        <Footer />
      </body>
    </html>
  )
}