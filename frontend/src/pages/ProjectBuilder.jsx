import React, { useState } from 'react'
import { Layout } from '../components/Layout'
import { FiLayers, FiCpu, FiDatabase, FiArrowRight } from 'react-icons/fi'

export const ProjectBuilderPage = () => {
  const [idea, setIdea] = useState('')
  const [result, setResult] = useState(null)

  const handleBuild = () => {
    if (!idea.trim()) return
    setResult({
      architecture: `Modular microservices architecture for ${idea}`,
      stack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Redis'],
      schema: ['users', 'projects', 'sessions', 'analytics'],
      api: ['GET /api/v1/projects', 'POST /api/v1/auth/login', 'GET /api/v1/metrics'],
      roadmap: ['Plan MVP', 'Build core features', 'Add AI feedback', 'Deploy and iterate'],
      resume: `Designed and built an AI-enabled ${idea} with modern web architecture and recruiter-friendly outcomes.`,
    })
  }

  return (
    <Layout>
      <div className="min-h-[calc(100vh-5.5rem)] bg-[#0B0F19] text-slate-100">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="rounded-[2rem] border border-white/10 bg-[#101426]/95 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Build Project With AI</p>
                <h1 className="mt-4 text-4xl font-bold text-white">Turn your idea into a developer-ready plan.</h1>
                <p className="mt-4 max-w-2xl text-slate-300">Generate architecture, tech stack, database schema, API design, and roadmap for your next project.</p>
              </div>
              <div className="inline-flex items-center gap-3 rounded-3xl bg-slate-950/80 px-5 py-4 text-sm text-slate-200">
                <FiLayers className="text-cyan-300" /> AI project generator
              </div>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[2rem] border border-white/10 bg-[#0B1220]/95 p-6 shadow-inner shadow-slate-950/20 ring-1 ring-white/10">
                <label className="block text-sm font-semibold text-slate-300">Project idea</label>
                <textarea
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  rows={6}
                  placeholder="E.g. AI-powered interview prep platform for developers"
                  className="mt-4 w-full rounded-3xl border border-slate-700 bg-[#0B1220] px-5 py-4 text-sm text-slate-100 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                />
                <button
                  onClick={handleBuild}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]"
                >
                  Build project plan <FiArrowRight />
                </button>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-[#0B1220]/95 p-6 shadow-inner shadow-slate-950/20 ring-1 ring-white/10">
                <div className="grid gap-4">
                  <div className="rounded-3xl bg-slate-950/80 p-5">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">What you get</p>
                    <ul className="mt-4 space-y-3 text-sm text-slate-300">
                      <li>• Architecture blueprint</li>
                      <li>• Folder structure</li>
                      <li>• Tech stack recommendation</li>
                      <li>• API and DB schema</li>
                      <li>• Resume bullet</li>
                    </ul>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 p-5">
                    <div className="flex items-center gap-3 text-slate-300">
                      <FiCpu />
                      <span>AI-backed architecture generation</span>
                    </div>
                    <div className="mt-3 flex items-center gap-3 text-slate-300">
                      <FiDatabase />
                      <span>Database-first thinking</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {result && (
              <div className="mt-10 space-y-6 rounded-[2rem] border border-cyan-400/10 bg-[#0B1220]/95 p-6 shadow-2xl shadow-cyan-500/10 ring-1 ring-cyan-400/10">
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="rounded-3xl bg-slate-950/90 p-5">
                    <h2 className="text-lg font-semibold text-white">Architecture</h2>
                    <p className="mt-3 text-slate-300">{result.architecture}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/90 p-5">
                    <h2 className="text-lg font-semibold text-white">Tech Stack</h2>
                    <ul className="mt-3 list-disc pl-5 text-slate-300">
                      {result.stack.map((item) => (<li key={item}>{item}</li>))}
                    </ul>
                  </div>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="rounded-3xl bg-slate-950/90 p-5">
                    <h2 className="text-lg font-semibold text-white">Database Schema</h2>
                    <ul className="mt-3 list-disc pl-5 text-slate-300">
                      {result.schema.map((item) => (<li key={item}>{item}</li>))}
                    </ul>
                  </div>
                  <div className="rounded-3xl bg-slate-950/90 p-5">
                    <h2 className="text-lg font-semibold text-white">API Design</h2>
                    <ul className="mt-3 list-disc pl-5 text-slate-300">
                      {result.api.map((item) => (<li key={item}>{item}</li>))}
                    </ul>
                  </div>
                </div>
                <div className="rounded-3xl bg-slate-950/90 p-5">
                  <h2 className="text-lg font-semibold text-white">Roadmap</h2>
                  <ol className="mt-3 list-decimal pl-5 text-slate-300">
                    {result.roadmap.map((item) => (<li key={item}>{item}</li>))}
                  </ol>
                </div>
                <div className="rounded-3xl bg-slate-950/90 p-5">
                  <h2 className="text-lg font-semibold text-white">Resume Description</h2>
                  <p className="mt-3 text-slate-300">{result.resume}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
