import React, { useState, useEffect } from 'react'
import { Layout } from '../components/Layout'
import { userService } from '../services'
import { useAuth } from '../hooks/useAuth'

export const AnalyticsPage = () => {
  const { user, isAuthenticated } = useAuth()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadStats()
    }
  }, [user])

  const loadStats = async () => {
    try {
      const response = await userService.getUserStats(user.id)
      setStats(response.data)
    } catch (err) {
      console.error('Failed to load stats:', err)
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) return <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] text-slate-100">Please login first</div>

  return (
    <Layout>
      <div className="min-h-[calc(100vh-5.5rem)] bg-[#0B0F19] text-slate-100">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="rounded-[2rem] border border-slate-800 bg-[#101426]/95 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Analytics</p>
                <h1 className="mt-4 text-4xl font-bold text-white">AI-powered performance insights</h1>
                <p className="mt-4 max-w-2xl text-slate-400">Move your core progress and career metrics out of a dashboard template and into a data-driven mentor experience.</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 px-5 py-4 text-sm text-slate-300">
                Live career pulse, code health, and interview readiness
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-4">
              <InfoCard label="Code Quality" value={`${stats?.coding_score ?? 82}/100`} accent="from-cyan-500 to-blue-500" />
              <InfoCard label="Interview Readiness" value={`${stats?.interview_score ?? 79}/100`} accent="from-violet-500 to-fuchsia-500" />
              <InfoCard label="Career Score" value={`${stats?.career_score ?? 88}/100`} accent="from-emerald-500 to-teal-500" />
              <InfoCard label="Learning Velocity" value={`${stats?.learning_velocity ?? 65}%`} accent="from-sky-500 to-cyan-500" />
            </div>
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[2rem] border border-slate-800 bg-[#101426]/95 p-8 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10">
              <h2 className="text-2xl font-bold text-white">Career Intelligence</h2>
              <p className="mt-3 text-slate-400">Recent insights from your code reviews, interviews, and learning progress.</p>
              <div className="mt-8 space-y-6">
                {['AI recommended interview practice', 'Resume score improvement', 'Code review consistency'].map((item) => (
                  <div key={item} className="rounded-3xl bg-[#0B1220]/95 p-5 ring-1 ring-slate-800">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Insight</p>
                    <p className="mt-3 text-lg font-semibold text-white">{item}</p>
                    <p className="mt-2 text-sm text-slate-400">{item} is trending upward thanks to your latest AI sessions.</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-800 bg-[#101426]/95 p-8 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10">
              <h2 className="text-2xl font-bold text-white">Activity snapshot</h2>
              <div className="mt-6 space-y-4">
                {[
                  { title: 'Code reviews completed', value: stats?.reviews_completed ?? 14 },
                  { title: 'Interview sessions', value: stats?.interview_sessions ?? 6 },
                  { title: 'Roadmap milestones', value: stats?.milestones_completed ?? 5 },
                ].map((item) => (
                  <div key={item.title} className="rounded-3xl bg-[#0B1220]/95 p-4">
                    <p className="text-sm text-slate-400">{item.title}</p>
                    <p className="mt-2 text-3xl font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-[2rem] border border-slate-800 bg-[#101426]/95 p-8 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10">
            <h2 className="text-2xl font-bold text-white">Progress dashboard</h2>
            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              <MetricCard label="Focus streak" value={`${stats?.focus_streak ?? 18} days`} />
              <MetricCard label="Bug fix velocity" value={`${stats?.bug_fix_rate ?? 92}%`} />
              <MetricCard label="Interview confidence" value={`${stats?.confidence_score ?? 81}%`} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

const InfoCard = ({ label, value, accent }) => (
  <div className={`rounded-[1.8rem] p-6 text-white shadow-2xl shadow-slate-950/20 bg-gradient-to-br ${accent}`}>
    <p className="text-sm uppercase tracking-[0.3em] text-slate-200">{label}</p>
    <p className="mt-6 text-3xl font-semibold">{value}</p>
  </div>
)

const MetricCard = ({ label, value }) => (
  <div className="rounded-3xl bg-[#0B1220]/95 p-6 ring-1 ring-slate-800">
    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{label}</p>
    <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
  </div>
)
