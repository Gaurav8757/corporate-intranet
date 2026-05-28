import React, { useState } from 'react'
import { LayoutDashboard, Users, HeartHandshake, BookOpen, Smile, ShieldAlert, Smartphone, UsersRound, Menu, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useIntranetStore } from '../store/useIntranetStore'

export const Layout = ({ activeTab, setActiveTab, children }) => {
  const { currentUser, employees, setCurrentUser } = useIntranetStore()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'directory', name: 'Colleague Directory', icon: Users },
    { id: 'celebration', name: 'Celebration Hub', icon: HeartHandshake },
    { id: 'knowledge', name: 'Knowledge Hub', icon: BookOpen },
    { id: 'culture', name: 'Culture & Experiences', icon: Smile },
    { id: 'admin', name: 'Admin Command', icon: ShieldAlert },
    { id: 'mobile', name: 'Mobile App Emulation', icon: Smartphone },
  ]

  const dropdownOptionStyle = {
    backgroundColor: '#0f172a',
    color: '#f8fafc'
  }

  return (
    <div className="h-screen flex bg-slate-950 text-slate-100 overflow-hidden">
      
      {/* Overlay for mobile drawer */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/80 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar - Fixed left column */}
      <aside 
        className={`fixed md:sticky top-0 left-0 h-full z-50 border-r border-slate-800 bg-slate-900/90 backdrop-blur-md flex flex-col justify-between shrink-0 transition-all duration-300 overflow-y-auto overflow-x-hidden ${
          mobileOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0'
        } ${isCollapsed ? 'md:w-20' : 'md:w-64'}`}
      >
        <div>
          {/* Logo & Collapse Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center font-bold text-white text-lg shrink-0">N</div>
              {!isCollapsed && <span className="font-bold text-xl tracking-wider text-white transition-opacity duration-200">NEXUS</span>}
            </div>
            
            {/* Desktop Collapse Trigger */}
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden md:flex p-1 hover:bg-slate-800 rounded-md text-slate-400 hover:text-white"
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>

            {/* Mobile Close Button */}
            <button 
              onClick={() => setMobileOpen(false)}
              className="md:hidden p-1 hover:bg-slate-800 rounded-md text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id)
                    setMobileOpen(false)
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all group ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/25'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                  }`}
                  title={isCollapsed ? item.name : undefined}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className={`transition-opacity duration-200 truncate ${isCollapsed ? 'md:hidden' : 'block'}`}>
                    {item.name}
                  </span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* User Session Switcher (at bottom of sidebar) */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/30">
          {!isCollapsed ? (
            <>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Switch Session Role</span>
                <UsersRound className="w-3.5 h-3.5 text-slate-500" />
              </div>
              <select
                value={currentUser.id}
                onChange={(e) => {
                  const selected = employees.find(emp => emp.id === e.target.value)
                  if (selected) setCurrentUser(selected)
                }}
                className="w-full bg-slate-950 border border-slate-700 text-xs text-slate-200 px-2 py-1.5 rounded focus:outline-none focus:border-brand-500 cursor-pointer"
              >
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id} style={dropdownOptionStyle}>
                    {emp.name} ({emp.role.includes("CEO") ? "Admin" : "Employee"})
                  </option>
                ))}
              </select>
            </>
          ) : (
            <div className="flex justify-center text-slate-500" title="Switch Session (Expand Sidebar)">
              <UsersRound className="w-5 h-5" />
            </div>
          )}
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        
        {/* Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/20 px-6 flex items-center justify-between sticky top-0 z-30 backdrop-blur-md">
          <div className="flex items-center gap-4">
            
            {/* Mobile Drawer Trigger */}
            <button 
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-1.5 hover:bg-slate-800 rounded-md text-slate-400 hover:text-white shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <h2 className="text-lg font-bold text-white capitalize md:block hidden">
              {navItems.find(item => item.id === activeTab)?.name || 'Nexus'}
            </h2>
            
            {/* Small screen brand logo */}
            <div className="md:hidden flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-brand-600 flex items-center justify-center font-bold text-white text-xs">N</div>
              <span className="font-bold text-sm text-white">NEXUS</span>
            </div>
          </div>

          {/* Current User Pill */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="block text-xs font-semibold text-white">{currentUser.name}</span>
              <span className="block text-[10px] text-slate-450">{currentUser.role}</span>
            </div>
            <img src={currentUser.avatar} alt={currentUser.name} className="w-9 h-9 rounded-full object-cover border border-slate-700 shrink-0" />
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

    </div>
  )
}
export default Layout;
