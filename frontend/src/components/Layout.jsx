import { NavLink } from 'react-router-dom'
import { useUIStore } from '../context/store'
import { FiMoon, FiSun, FiMenu, FiHome, FiCode, FiBarChart2, FiFileText, FiMessageCircle, FiZap, FiBriefcase, FiBookOpen, FiSettings } from 'react-icons/fi'

export const Navbar = () => {
  const { isDarkMode, toggleDarkMode, toggleSidebar } = useUIStore()

  return (
    <nav className="fixed inset-x-0 top-0 z-30 border-b border-slate-800 bg-[#0B0F19]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleSidebar}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-800 bg-[#0B1220] text-slate-200 shadow-lg shadow-slate-900/20 transition hover:border-cyan-500/30 hover:bg-[#11172E]"
          >
            <FiMenu size={20} />
          </button>
          <NavLink to="/" className="flex items-center gap-3 text-lg font-semibold text-slate-100">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 text-white shadow-lg shadow-cyan-500/20">AI</span>
            <div>
              <p className="text-sm font-semibold">CodeMentor AI</p>
              <p className="text-xs text-slate-400">Software Engineering Copilot</p>
            </div>
          </NavLink>
        </div>

        <button
          type="button"
          onClick={toggleDarkMode}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-800 bg-[#0B1220] text-slate-200 shadow-lg shadow-slate-900/20 transition hover:border-cyan-500/30 hover:bg-[#11172E]"
        >
          {isDarkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
        </button>
      </div>
    </nav>
  )
}

const menuItems = [
  { label: 'AI Mentor', href: '/', icon: FiMessageCircle },
  { label: 'Code Review', href: '/code-review', icon: FiCode },
  { label: 'Interview Coach', href: '/interview-coach', icon: FiZap },
  { label: 'Career Copilot', href: '/career-copilot', icon: FiBriefcase },
  { label: 'Project Builder', href: '/project-builder', icon: FiBookOpen },
  { label: 'Learning Roadmap', href: '/learning-roadmap', icon: FiBookOpen },
  { label: 'Analytics', href: '/analytics', icon: FiBarChart2 },
  { label: 'Settings', href: '/settings', icon: FiSettings },
]

export const Sidebar = () => {
  const { sidebarOpen } = useUIStore()

  return (
    <aside
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)] overflow-hidden border-r border-slate-800 bg-[#0B1220] shadow-lg transition-all duration-300 ${sidebarOpen ? 'w-72' : 'w-20'}`}
    >
      <nav className="mt-5 flex flex-col gap-2 px-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `group flex items-center gap-4 overflow-hidden rounded-3xl px-4 py-4 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-cyan-500/10 text-cyan-200 shadow-inner shadow-cyan-500/10'
                    : 'text-slate-300 hover:bg-slate-900/80 hover:text-white'
                }`
              }
            >
              <Icon className="min-w-[24px] text-lg" />
              {sidebarOpen && <span>{item.label}</span>}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}

export const Layout = ({ children }) => {
  const sidebarOpen = useUIStore((state) => state.sidebarOpen)

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 transition-colors duration-300">
      <Navbar />
      <Sidebar />
      <main className={`min-h-screen pt-24 transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-20'} p-6`}>{children}</main>
    </div>
  )
}
