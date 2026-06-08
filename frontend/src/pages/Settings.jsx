import React from 'react'
import { Layout } from '../components/Layout'
import { useUIStore } from '../context/store'

export const SettingsPage = () => {
  const { isDarkMode, toggleDarkMode } = useUIStore()

  return (
    <Layout>
      <div className="min-h-[calc(100vh-5.5rem)] bg-[#0B0F19] text-slate-100">
        <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
          <div className="rounded-[2rem] border border-white/10 bg-[#101426]/95 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
            <h1 className="text-4xl font-bold text-white">Settings</h1>
            <p className="mt-4 text-slate-400">Customize your AI copilot workspace, notifications, and appearance.</p>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="rounded-[1.8rem] border border-white/10 bg-[#0B1220]/95 p-6 shadow-inner shadow-slate-950/20 ring-1 ring-white/10">
                <h2 className="text-xl font-semibold text-white">Appearance</h2>
                <p className="mt-3 text-sm text-slate-400">Toggle theme and workspace style.</p>
                <button
                  onClick={toggleDarkMode}
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                </button>
              </div>
              <div className="rounded-[1.8rem] border border-white/10 bg-[#0B1220]/95 p-6 shadow-inner shadow-slate-950/20 ring-1 ring-white/10">
                <h2 className="text-xl font-semibold text-white">Workspace</h2>
                <p className="mt-3 text-sm text-slate-400">Voice commands, screenshot analysis, and developer tools coming soon.</p>
                <div className="mt-6 space-y-4">
                  <div className="rounded-3xl bg-slate-950/90 p-4">
                    <p className="text-sm text-slate-300">Voice Input</p>
                    <p className="mt-2 text-sm text-slate-500">Enable spoken prompts and AI coaching in future updates.</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/90 p-4">
                    <p className="text-sm text-slate-300">Screenshot Analysis</p>
                    <p className="mt-2 text-sm text-slate-500">Drag and drop code screenshots for instant review.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="rounded-[1.8rem] border border-white/10 bg-[#0B1220]/95 p-6 shadow-inner shadow-slate-950/20 ring-1 ring-white/10">
                <h2 className="text-xl font-semibold text-white">Account</h2>
                <p className="mt-3 text-sm text-slate-400">Manage your profile and authentication settings.</p>
                <div className="mt-6 space-y-4">
                  <div className="rounded-3xl bg-slate-950/90 p-4">
                    <p className="text-sm text-slate-300">Email</p>
                    <p className="mt-2 text-sm text-slate-500">user@example.com</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/90 p-4">
                    <p className="text-sm text-slate-300">Security</p>
                    <p className="mt-2 text-sm text-slate-500">Two-factor authentication coming soon.</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[1.8rem] border border-white/10 bg-[#0B1220]/95 p-6 shadow-inner shadow-slate-950/20 ring-1 ring-white/10">
                <h2 className="text-xl font-semibold text-white">Help</h2>
                <p className="mt-3 text-sm text-slate-400">Support resources and quick navigation to core AI tools.</p>
                <div className="mt-6 space-y-4">
                  <p className="rounded-3xl bg-slate-950/90 p-4 text-sm text-slate-300">Need help? Reach out at vaishnavivadithya28@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
