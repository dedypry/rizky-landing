import { useState } from 'react'
import { Navigate, NavLink, Outlet } from 'react-router-dom'
import {
  Boxes,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  ShieldCheck,
} from 'lucide-react'
import { useAuth } from '../providers/auth'
import { useSettings } from '../providers/settings'
import { logout } from '../services/authService'

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Kelola Produk', icon: Boxes, end: false },
  { to: '/admin/catalogs', label: 'Katalog PDF', icon: FileText, end: false },
  { to: '/admin/banners', label: 'Banner Beranda', icon: ImageIcon, end: false },
  { to: '/admin/settings', label: 'Pengaturan Toko', icon: Settings, end: false },
]

export default function AdminLayout() {
  const { user, loading } = useAuth()
  const { settings } = useSettings()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="size-10 animate-spin rounded-full border-4 border-slate-200 border-t-brand" />
          <p className="text-xs font-bold text-slate-500">Memuat Panel Admin...</p>
        </div>
      </div>
    )
  }

  if (!user) return <Navigate to="/admin/login" replace />

  const renderSidebarContent = (isCollapsed: boolean) => (
    <div className="flex h-full flex-col justify-between bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-slate-300 shadow-2xl transition-all duration-300">
      {/* Header Logo */}
      <div>
        <div
          className={`flex h-16 items-center border-b border-white/10 px-4 transition-all duration-300 ${
            isCollapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand to-brand-hover text-white shadow-lg shadow-brand/30">
              <ShieldCheck className="size-6 text-amber-300" />
            </span>
            {!isCollapsed && (
              <div className="min-w-0 leading-tight">
                <p className="truncate font-black text-white text-sm">{settings.storeName}</p>
                <p className="truncate text-[10px] font-bold tracking-widest text-amber-400 uppercase">
                  Panel Admin
                </p>
              </div>
            )}
          </div>

          {/* Desktop Toggle Button inside sidebar header */}
          {!isCollapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Tutup sidebar"
              className="hidden lg:flex size-8 cursor-pointer items-center justify-center rounded-xl bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white transition"
            >
              <PanelLeftClose className="size-4" />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5 p-3" aria-label="Menu navigasi admin">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileOpen(false)}
              title={isCollapsed ? label : undefined}
              className={({ isActive }) =>
                `group relative flex items-center gap-3.5 rounded-2xl px-3.5 py-3 text-xs font-black transition-all duration-200 ${
                  isCollapsed ? 'justify-center' : ''
                } ${
                  isActive
                    ? 'bg-gradient-to-r from-brand to-brand-hover text-white shadow-lg shadow-brand/30 border border-brand/40'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="size-5 shrink-0 transition-transform group-hover:scale-110" />
              {!isCollapsed && <span className="truncate">{label}</span>}

              {/* Tooltip on collapsed state */}
              {isCollapsed && (
                <span className="pointer-events-none absolute left-full ml-3 hidden rounded-xl bg-navy-950 px-3 py-1.5 text-xs font-bold text-white shadow-2xl group-hover:block z-50 whitespace-nowrap border border-white/10">
                  {label}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer Navigation */}
      <div className="space-y-1.5 border-t border-white/10 p-3">
        {/* Toggle Expand button if collapsed */}
        {isCollapsed && (
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            aria-label="Buka sidebar"
            title="Perluas Sidebar"
            className="hidden lg:flex w-full cursor-pointer items-center justify-center rounded-2xl bg-white/5 p-3 text-amber-300 hover:bg-white/10 transition"
          >
            <PanelLeftOpen className="size-5" />
          </button>
        )}

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          title={isCollapsed ? 'Lihat Website' : undefined}
          className={`flex items-center gap-3.5 rounded-2xl px-3.5 py-3 text-xs font-black text-slate-300 hover:bg-white/10 hover:text-white transition ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <ExternalLink className="size-5 shrink-0" />
          {!isCollapsed && <span>Lihat Website</span>}
        </a>

        <button
          type="button"
          onClick={() => logout()}
          title={isCollapsed ? 'Keluar' : undefined}
          className={`flex w-full cursor-pointer items-center gap-3.5 rounded-2xl px-3.5 py-3 text-xs font-black text-red-300 hover:bg-red-500/10 transition ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <LogOut className="size-5 shrink-0" />
          {!isCollapsed && <span>Keluar</span>}
        </button>
      </div>
    </div>
  )

  return (
    <div className={`min-h-svh bg-[#f6f8fb] transition-all duration-300 ${collapsed ? 'lg:pl-20' : 'lg:pl-64'}`}>
      {/* Desktop Permanent Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden lg:block transition-all duration-300 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderSidebarContent(collapsed)}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Tutup menu"
            className="absolute inset-0 cursor-pointer bg-navy-950/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative h-full w-72 shadow-2xl">
            {renderSidebarContent(false)}
          </aside>
        </div>
      )}

      {/* Sticky Header */}
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-6 shadow-xs">
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Buka menu"
            onClick={() => setMobileOpen(true)}
            className="cursor-pointer rounded-xl p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            <Menu className="size-6" />
          </button>

          {/* Desktop Toggle Button on Header */}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            title={collapsed ? 'Perluas Sidebar' : 'Ciutkan Sidebar'}
            className="hidden lg:flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-xs font-extrabold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
          >
            {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
            <span>{collapsed ? 'Buka Sidebar' : 'Tutup Sidebar'}</span>
          </button>
        </div>

        {/* Right Admin Profile Info */}
        <div className="flex items-center gap-3">
          <div className="text-right leading-tight">
            <p className="max-w-40 truncate text-xs font-black text-slate-900 sm:max-w-64">{user.email}</p>
            <p className="text-[10px] font-bold text-emerald-600 flex items-center justify-end gap-1">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" /> Administrator Online
            </p>
          </div>
          <span className="flex size-9 items-center justify-center rounded-2xl bg-brand-soft font-black text-brand uppercase shadow-inner text-sm">
            {user.email?.[0] ?? 'A'}
          </span>
        </div>
      </header>

      {/* Main Content View */}
      <main className="p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  )
}
