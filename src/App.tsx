import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './providers/auth'
import { SettingsProvider } from './providers/settings'
import LandingLayout from './layouts/LandingLayout'
import AdminLayout from './layouts/AdminLayout'
import LandingPage from './pages/landing'
import LoginPage from './pages/login'
import DashboardPage from './pages/dashboard'
import ProductsPage from './pages/products'
import CatalogsPage from './pages/admin/catalogs'
import SettingsPage from './pages/settings'
import BannersPage from './pages/admin/banners'
import ReturnPolicyPage from './pages/return-policy'


export default function App() {
  return (
    <BrowserRouter>
      <SettingsProvider>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<LandingLayout />}>
              <Route index element={<LandingPage />} />
              <Route path="return-policy" element={<ReturnPolicyPage />} />
            </Route>
            <Route path="/admin/login" element={<LoginPage />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="products" element={<ProductsPage />} />
              <Route path="catalogs" element={<CatalogsPage />} />
              <Route path="banners" element={<BannersPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>
          </Routes>
        </AuthProvider>
      </SettingsProvider>
    </BrowserRouter>
  )
}
