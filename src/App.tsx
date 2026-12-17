import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DemoStoreProvider } from './context/DemoStoreProvider'
import SiteLayout from './layouts/SiteLayout'
import AdminPage from './pages/AdminPage'
import CheckoutPage from './pages/CheckoutPage'
import { AboutPage, ContactPage, ReviewsPage } from './pages/ContentPages'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import OrderConfirmationPage from './pages/OrderConfirmationPage'
import ReservationPage from './pages/ReservationPage'

function App() {
  return (
    <BrowserRouter>
      <DemoStoreProvider>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
            <Route path="/reserve" element={<ReservationPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </DemoStoreProvider>
    </BrowserRouter>
  )
}

export default App
