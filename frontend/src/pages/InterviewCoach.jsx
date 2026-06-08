import React, { useMemo, useState } from 'react'
import { Layout } from '../components/Layout'
import { FiCheckCircle, FiZap, FiMessageCircle } from 'react-icons/fi'

const questions = {
  Frontend: [
    'Explain the Virtual DOM and re-rendering strategy.',
    'How would you optimize a React app for performance?',
    'Describe how CSS Grid differs from Flexbox.',
  ],
  Backend: [
    'Walk through a RESTful API design for a blog platform.',
    'How do you handle database migrations in production?',
    'Explain caching strategies for high traffic systems.',
  ],
  'Full Stack': [
    'How would you build a secure user authentication flow?',
    'Describe end-to-end deployment for a web app.',
    'What is your approach to state management across frontend and backend?',
  ],
  'Data Science': [
    'Explain the difference between supervised and unsupervised learning.',
    'How do you handle feature engineering for a classification model?',
    'What is cross-validation and why is it important?',
  ],
  'AI Engineer': [
    'Explain the transformer architecture at a high level.',
    'How do you deploy a machine learning model to production?',
    'Describe a technique to reduce model bias.',
  ],
}

export const InterviewCoachPage = () => {
  const [role, setRole] = useState('Frontend')
  const [difficulty, setDifficulty] = useState('Medium')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [history, setHistory] = useState([])
  const [report, setReport] = useState(null)

  const currentQuestion = useMemo(() => questions[role][currentIndex], [role, currentIndex])

  const handleSubmitAnswer = () => {
    if (!answer.trim()) return
    const entry = {
      question: currentQuestion,
      answer,
      score: Math.floor(70 + Math.random() * 25),
      feedback: 'Good structure. Add more specifics and clarify your implementation choices.',
    }
    setHistory((prev) => [...prev, entry])
    setAnswer('')
    if (currentIndex < questions[role].length - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      const accuracy = Math.round(history.reduce((sum, item) => sum + item.score, entry.score) / (history.length + 1))
      setReport({ technical: accuracy, communication: Math.max(75, accuracy - 5), confidence: Math.max(70, accuracy - 10), problemSolving: Math.max(72, accuracy - 8) })
    }
  }

  const handleRestart = () => {
    setCurrentIndex(0)
    setAnswer('')
    setHistory([])
    setReport(null)
  }

  return (
    <Layout>
      <div className="min-h-[calc(100vh-5.5rem)] bg-[#0B0F19] text-slate-100">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[2rem] border border-white/10 bg-[#101426]/90 p-8 shadow-2xl shadow-slate-950/30">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Interview Coach</p>
                  <h1 className="text-4xl font-bold text-white">Practice like a pro.</h1>
                </div>
                <div className="inline-flex items-center gap-2 rounded-3xl bg-slate-900/80 px-4 py-3 text-sm text-slate-200">
                  <FiMessageCircle /> AI interviewer
                </div>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/80 p-5 ring-1 ring-white/10">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Role</p>
                  <select
                    value={role}
                    onChange={(e) => {
                      setRole(e.target.value)
                      setCurrentIndex(0)
                      setHistory([])
                      setReport(null)
                    }}
                    className="mt-3 w-full rounded-3xl border border-slate-700 bg-[#0B1220] px-4 py-3 text-sm text-slate-100 outline-none"
                  >
                    {Object.keys(questions).map((roleOption) => (
                      <option key={roleOption} value={roleOption}>{roleOption}</option>
                    ))}
                  </select>
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-5 ring-1 ring-white/10">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Difficulty</p>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="mt-3 w-full rounded-3xl border border-slate-700 bg-[#0B1220] px-4 py-3 text-sm text-slate-100 outline-none"
                  >
                    {['Easy', 'Medium', 'Hard'].map((level) => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-8 rounded-[2rem] bg-slate-950/80 p-6 ring-1 ring-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Question {currentIndex + 1} / {questions[role].length}</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">{currentQuestion}</h2>
                  </div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-300">
                    <FiZap size={20} />
                  </div>
                </div>

                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  rows={8}
                  placeholder="Type your answer here..."
                  className="mt-6 w-full resize-none rounded-3xl border border-slate-700 bg-[#0B1220] px-5 py-4 text-sm text-slate-100 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    onClick={handleSubmitAnswer}
                    className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                  >
                    Submit answer
                  </button>
                  <button
                    onClick={handleRestart}
                    className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400"
                  >
                    Restart session
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2rem] border border-white/10 bg-[#101426]/90 p-6 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10">
                <h2 className="text-xl font-semibold text-white">Live evaluation</h2>
                <p className="mt-2 text-sm text-slate-400">Your AI coach scores every answer on technical accuracy, communication, confidence, and problem solving.</p>
                <div className="mt-6 space-y-4">
                  <div className="rounded-3xl bg-[#0B1220] p-4">
                    <p className="text-sm text-slate-400">Technical Accuracy</p>
                    <div className="mt-3 h-3 rounded-full bg-slate-800">
                      <div className="h-3 rounded-full bg-cyan-500" style={{ width: report ? `${report.technical}%` : '60%' }}></div>
                    </div>
                  </div>
                  <div className="rounded-3xl bg-[#0B1220] p-4">
                    <p className="text-sm text-slate-400">Communication</p>
                    <div className="mt-3 h-3 rounded-full bg-slate-800">
                      <div className="h-3 rounded-full bg-violet-500" style={{ width: report ? `${report.communication}%` : '68%' }}></div>
                    </div>
                  </div>
                  <div className="rounded-3xl bg-[#0B1220] p-4">
                    <p className="text-sm text-slate-400">Confidence</p>
                    <div className="mt-3 h-3 rounded-full bg-slate-800">
                      <div className="h-3 rounded-full bg-blue-500" style={{ width: report ? `${report.confidence}%` : '72%' }}></div>
                    </div>
                  </div>
                  <div className="rounded-3xl bg-[#0B1220] p-4">
                    <p className="text-sm text-slate-400">Problem Solving</p>
                    <div className="mt-3 h-3 rounded-full bg-slate-800">
                      <div className="h-3 rounded-full bg-emerald-500" style={{ width: report ? `${report.problemSolving}%` : '66%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
              {report && (
                <div className="rounded-[2rem] border border-cyan-400/10 bg-[#101426]/90 p-6 shadow-2xl shadow-cyan-500/10 ring-1 ring-cyan-400/10">
                  <h2 className="text-xl font-semibold text-white">Final Report</h2>
                  <div className="mt-5 grid gap-4">
                    {Object.entries(report).map(([key, value]) => (
                      <div key={key} className="rounded-3xl bg-slate-950/90 p-4">
                        <div className="flex items-center justify-between text-sm text-slate-400">
                          <span>{key.replace(/([A-Z])/g, ' $1')}</span>
                          <span className="font-semibold text-white">{value}%</span>
                        </div>
                        <p className="mt-3 text-sm text-slate-300">AI suggests focusing on clear examples, concise architecture communication, and stronger confidence in answer reasoning.</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
