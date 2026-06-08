import React, { useState } from 'react'
import { Layout } from '../components/Layout'
import { FiClock, FiBookOpen, FiTrendingUp } from 'react-icons/fi'

const goals = [
  'Become AI Engineer',
  'Master Full Stack',
  'Level Up Frontend',
  'Prepare for tech interviews',
]

const plans = {
  'Become AI Engineer': [
    { month: 'Month 1', focus: 'Python, ML fundamentals, linear algebra' },
    { month: 'Month 2', focus: 'Deep learning, transformers, model training' },
    { month: 'Month 3', focus: 'Deployment, MLOps, serving models' },
    { month: 'Month 4', focus: 'AI product design and portfolio projects' },
  ],
  'Master Full Stack': [
    { month: 'Month 1', focus: 'React, Next.js, frontend architecture' },
    { month: 'Month 2', focus: 'Node.js, databases, APIs' },
    { month: 'Month 3', focus: 'DevOps, testing, CI/CD' },
    { month: 'Month 4', focus: 'Full product launches and portfolio polish' },
  ],
  'Level Up Frontend': [
    { month: 'Month 1', focus: 'Advanced CSS, accessibility, performance' },
    { month: 'Month 2', focus: 'React patterns, state management, hooks' },
    { month: 'Month 3', focus: 'Design systems and component libraries' },
    { month: 'Month 4', focus: 'Projects, interview questions, live review' },
  ],
  'Prepare for tech interviews': [
    { month: 'Month 1', focus: 'Data structures, arrays, strings' },
    { month: 'Month 2', focus: 'Trees, graphs, dynamic programming' },
    { month: 'Month 3', focus: 'System design and architecture' },
    { month: 'Month 4', focus: 'Mock interviews and refinement' },
  ],
}

export const LearningRoadmapPage = () => {
  const [goal, setGoal] = useState('Become AI Engineer')

  return (
    <Layout>
      <div className="min-h-[calc(100vh-5.5rem)] bg-[#0B0F19] text-slate-100">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="rounded-[2rem] border border-white/10 bg-[#101426]/95 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-300">Learning Roadmap</p>
                <h1 className="mt-4 text-4xl font-bold text-white">Personalized growth plans for modern engineers</h1>
                <p className="mt-4 max-w-2xl text-slate-300">Choose your goal and let the AI build a month-by-month roadmap with progress tracking and focused study units.</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 px-5 py-4 text-sm text-slate-200">
                <FiTrendingUp className="inline mr-2 text-cyan-300" /> Career-driven learning
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full rounded-3xl border border-slate-700 bg-[#0B1220] px-5 py-4 text-slate-100 outline-none sm:w-auto"
              >
                {goals.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <div className="rounded-3xl bg-slate-950/80 px-5 py-4 text-sm text-slate-300">
                <FiClock className="inline mr-2 text-cyan-300" /> 4-month structured path
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {plans[goal].map((item) => (
                <div key={item.month} className="rounded-[1.8rem] border border-white/10 bg-[#0B1220]/95 p-6 shadow-inner shadow-slate-950/20 ring-1 ring-white/10">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{item.month}</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">{item.focus}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-300">This month focuses on practical learning and building the skills recruiters are looking for.</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-[2rem] border border-cyan-400/10 bg-[#0B1220]/95 p-6 shadow-2xl shadow-cyan-500/10 ring-1 ring-cyan-400/10">
              <h2 className="text-xl font-semibold text-white">Progress tracking preview</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {['Learning streak', 'Tasks completed', 'Focus score'].map((label, index) => (
                  <div key={label} className="rounded-3xl bg-slate-950/90 p-5">
                    <p className="text-sm text-slate-400">{label}</p>
                    <p className="mt-3 text-3xl font-bold text-white">{60 + index * 12}%</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
