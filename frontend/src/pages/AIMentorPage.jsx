import React, { useState } from 'react'
import { Layout } from '../components/Layout'
import { FiMic, FiImage, FiUploadCloud, FiGithub, FiCode, FiStar } from 'react-icons/fi'

const prompts = [
  'Analyze Python Code',
  'Generate DSA Roadmap',
  'Mock Interview',
  'Resume Review',
  'GitHub Review',
  'Project Ideas',
  'System Design Practice',
  'Debug My Code',
]

export const AIMentorPage = () => {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  const handlePrompt = (prompt) => {
    setQuery(prompt)
    setResponse(`Generating AI guidance for: "${prompt}"...`)
  }

  const handleSubmit = () => {
    if (!query.trim()) return
    setLoading(true)
    setResponse('Thinking like your AI software engineering mentor...')
    setTimeout(() => {
      setLoading(false)
      setResponse(`AI Assistant has prepared a tailored response for:\n\n${query}\n\nNext step: review the recommendation and run it with your code/project.`)
    }, 900)
  }

  return (
    <Layout>
      <div className="min-h-[calc(100vh-5.5rem)] bg-[#0B0F19] text-slate-100">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="rounded-[2.5rem] border border-white/10 bg-white/5 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl p-10">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
              <div className="space-y-6">
                <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200">
                  <FiStar className="text-cyan-300" /> AI Software Engineering Copilot
                </p>
                <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
                  Your AI Software Engineering Mentor
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-300">
                  Analyze code, prepare interviews, build projects, fix bugs, and get career guidance with a ChatGPT-level coding assistant designed for real engineering growth.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-white/10">
                    <h2 className="text-sm uppercase tracking-[0.3em] text-slate-400">Fast actions</h2>
                    <p className="mt-3 text-sm text-slate-300">Ask anything—from debugging help to resume advice—without switching tools.</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-white/10">
                    <h2 className="text-sm uppercase tracking-[0.3em] text-slate-400">AI in context</h2>
                    <p className="mt-3 text-sm text-slate-300">Tap into code, interview, career, and GitHub intelligence in one workspace.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-[#0B1322]/95 p-8 shadow-2xl shadow-slate-950/50">
                <div className="flex items-center justify-between gap-4 rounded-3xl bg-slate-950/80 p-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">AI Assistant</p>
                    <h2 className="text-xl font-semibold text-white">Ask anything</h2>
                  </div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-300">
                    <FiMic size={20} />
                  </div>
                </div>
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  rows={8}
                  placeholder="Ask anything..."
                  className="mt-6 w-full resize-none rounded-3xl border border-slate-800 bg-[#101426] px-5 py-4 text-base text-white outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
                <div className="mt-5 flex flex-wrap gap-3">
                  {prompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handlePrompt(prompt)}
                      className="rounded-full border border-slate-700 bg-slate-950/90 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-white"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl shadow-cyan-500/20 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? 'Generating your answer...' : 'Run AI Mentor'}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/20 ring-1 ring-white/10">
              <h3 className="text-sm uppercase tracking-[0.25em] text-cyan-300">Experience</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">A single conversational workspace for code review, interview prep, portfolio building, and career growth.</p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/20 ring-1 ring-white/10">
              <h3 className="text-sm uppercase tracking-[0.25em] text-violet-300">Advanced features</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>• Voice input & code screenshot analysis</li>
                <li>• Upload resume PDF or GitHub repo</li>
                <li>• AI study planner & bug fix generator</li>
              </ul>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/20 ring-1 ring-white/10">
              <h3 className="text-sm uppercase tracking-[0.25em] text-blue-300">Fast launch</h3>
              <div className="mt-4 grid gap-3">
                <button className="rounded-3xl border border-slate-700 bg-[#0B1220] px-4 py-3 text-left text-sm text-slate-200 transition hover:border-cyan-400">
                  <FiUploadCloud className="inline mr-2" /> Upload resume PDF
                </button>
                <button className="rounded-3xl border border-slate-700 bg-[#0B1220] px-4 py-3 text-left text-sm text-slate-200 transition hover:border-blue-400">
                  <FiGithub className="inline mr-2" /> Analyze GitHub repo
                </button>
                <button className="rounded-3xl border border-slate-700 bg-[#0B1220] px-4 py-3 text-left text-sm text-slate-200 transition hover:border-violet-400">
                  <FiImage className="inline mr-2" /> Code screenshot analysis
                </button>
              </div>
            </div>
          </div>

          {response && (
            <div className="mt-10 rounded-[2rem] border border-white/10 bg-[#0B1226]/95 p-8 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10">
              <h2 className="text-xl font-semibold text-white">AI Mentor Response</h2>
              <pre className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-300">{response}</pre>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
