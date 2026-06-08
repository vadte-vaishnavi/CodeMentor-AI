import React, { useState } from 'react'
import { Layout } from '../components/Layout'
import { FiFileText, FiLinkedin, FiGithub, FiBriefcase, FiArrowRight } from 'react-icons/fi'

const features = [
  { title: 'Resume Review', description: 'Optimize your resume for ATS and recruiter impact.', icon: FiFileText },
  { title: 'LinkedIn Review', description: 'Get a profile ready for recruiter search and messaging.', icon: FiLinkedin },
  { title: 'GitHub Review', description: 'Improve your repo quality and open-source presence.', icon: FiGithub },
  { title: 'Portfolio Review', description: 'Make your portfolio shine with project storytelling.', icon: FiBriefcase },
]

export const CareerCopilotPage = () => {
  const [focus, setFocus] = useState('Resume Review')
  const [summary, setSummary] = useState('')

  const handleAnalyze = () => {
    if (!focus) return
    setSummary(`AI Career Copilot has generated a detailed review for ${focus}. Expect strengths, weaknesses, and a recruiter readiness action plan.`)
  }

  return (
    <Layout>
      <div className="min-h-[calc(100vh-5.5rem)] bg-[#0B0F19] text-slate-100">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="rounded-[2rem] border border-white/10 bg-[#101426]/95 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Career Copilot</p>
                <h1 className="mt-4 text-4xl font-bold text-white">Get recruiter-ready with AI career guidance</h1>
                <p className="mt-4 max-w-2xl text-slate-300">Run resume, LinkedIn, GitHub, and portfolio reviews together, then get a clear improvement plan and readiness score.</p>
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon
                return (
                  <button
                    key={feature.title}
                    type="button"
                    onClick={() => setFocus(feature.title)}
                    className={`group rounded-[1.75rem] border p-6 text-left transition ${focus === feature.title ? 'border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/10' : 'border-white/10 bg-slate-950/80 hover:border-cyan-400'}`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
                        <Icon size={20} />
                      </span>
                      <div>
                        <h2 className="text-lg font-semibold text-white">{feature.title}</h2>
                        <p className="mt-2 text-sm text-slate-300">{feature.description}</p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="rounded-[2rem] border border-white/10 bg-[#0B1220]/95 p-6 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Selected review</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">{focus}</h2>
                  </div>
                  <FiArrowRight className="text-cyan-300" />
                </div>
                <div className="mt-6 space-y-4">
                  <div className="rounded-3xl bg-slate-950/80 p-4">
                    <p className="text-sm text-slate-400">Upload your resume or LinkedIn summary, then hit analyze to receive recruiter-focused suggestions.</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 p-4">
                    <p className="text-sm text-slate-400">AI will identify strengths, gaps, and a concrete improvement plan tailored to your career goal.</p>
                  </div>
                </div>
                <button
                  onClick={handleAnalyze}
                  className="mt-8 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]"
                >
                  Analyze {focus}
                </button>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-[#0B1220]/95 p-6 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10">
                <h2 className="text-xl font-semibold text-white">Career readiness</h2>
                <p className="mt-4 text-sm text-slate-400">AI scores your profile on recruiter readiness and highlights what to improve first.</p>
                <div className="mt-6 space-y-4">
                  {['Weaknesses', 'Strengths', 'Improvement Plan', 'Recruiter Readiness Score'].map((headline) => (
                    <div key={headline} className="rounded-3xl bg-slate-950/80 p-4">
                      <p className="text-sm font-semibold text-white">{headline}</p>
                      <p className="mt-2 text-sm text-slate-400">{headline === 'Recruiter Readiness Score' ? '87/100' : `AI powered guidance for ${headline.toLowerCase()}.`}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {summary && (
              <div className="mt-10 rounded-[2rem] border border-cyan-400/10 bg-[#0B1220]/95 p-6 shadow-2xl shadow-cyan-500/10 ring-1 ring-cyan-400/10">
                <h2 className="text-xl font-semibold text-white">Career Copilot Summary</h2>
                <p className="mt-4 whitespace-pre-line text-slate-300">{summary}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
