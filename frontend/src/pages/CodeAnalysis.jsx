import React, { useState, useEffect } from 'react'
import { Layout } from '../components/Layout'
import { codeAnalysisService } from '../services'
import { useAuth } from '../hooks/useAuth'

export const CodeReviewPage = () => {
  const { isAuthenticated } = useAuth()
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('python')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const languages = ['python', 'javascript', 'java', 'cpp', 'c']
  const sampleCode = {
    python: `def two_sum(nums, target):\n    lookup = {}\n    for i, num in enumerate(nums):\n        if target - num in lookup:\n            return [lookup[target - num], i]\n        lookup[num] = i`,
    javascript: `function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) return [map.get(complement), i];\n    map.set(nums[i], i);\n  }\n}`,
    java: `public int[] twoSum(int[] nums, int target) {\n  Map<Integer, Integer> map = new HashMap<>();\n  for (int i = 0; i < nums.length; i++) {\n    int complement = target - nums[i];\n    if (map.containsKey(complement)) return new int[] { map.get(complement), i };\n    map.put(nums[i], i);\n  }\n  throw new IllegalArgumentException("No two sum solution");\n}`,
    cpp: `vector<int> twoSum(vector<int>& nums, int target) {\n  unordered_map<int, int> lookup;\n  for (int i = 0; i < nums.size(); ++i) {\n    int complement = target - nums[i];\n    if (lookup.count(complement)) return {lookup[complement], i};\n    lookup[nums[i]] = i;\n  }\n  return {};\n}`,
    c: `#include <stdlib.h>\n#include <stdio.h>\nint* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n  *returnSize = 0;\n  return NULL;\n}`,
  }

  const handleAnalyze = async () => {
    if (!code.trim()) {
      setError('Please enter some code')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await codeAnalysisService.analyzeCode(code, language)
      setAnalysis(response.data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to analyze code')
    } finally {
      setLoading(false)
    }
  }

  const beforeCode = code
  const afterCode = analysis?.refactored_code || 'Refactored code will appear here after analysis.'

  if (!isAuthenticated) return <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] text-slate-100">Please login first</div>

  return (
    <Layout>
      <div className="min-h-[calc(100vh-5.5rem)] bg-[#0B0F19] text-slate-100">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="rounded-[2rem] border border-slate-800 bg-[#101426]/95 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-violet-300">AI Code Review</p>
                <h1 className="mt-4 text-4xl font-bold text-white">Chat-style code review for every repository.</h1>
                <p className="mt-4 max-w-2xl text-slate-400">Paste code, review feedback, and compare before/after suggestions in one modern AI experience.</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 px-5 py-4 text-sm text-slate-300">Split-screen editor + AI analysis</div>
            </div>

            <div className="mt-10 grid gap-8 xl:grid-cols-[1.3fr_0.9fr]">
              <div className="rounded-[2rem] border border-slate-800 bg-[#0B1220]/95 p-6 shadow-inner shadow-slate-950/20 ring-1 ring-white/10">
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Language</label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full rounded-3xl border border-slate-700 bg-[#0B1220] px-4 py-3 text-slate-100 outline-none sm:w-auto"
                    >
                      {languages.map((lang) => (
                        <option key={lang} value={lang}>{lang.toUpperCase()}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={() => setCode(sampleCode[language])}
                    className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
                  >
                    Load sample {language.toUpperCase()}
                  </button>
                </div>
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  rows={18}
                  placeholder="Paste your code here..."
                  className="w-full resize-none rounded-[1.75rem] border border-slate-700 bg-[#0B1220] px-5 py-4 text-sm text-slate-100 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 font-mono"
                />
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? 'Reviewing code...' : 'Run AI review'}
                  </button>
                  <button
                    onClick={() => {
                      setCode('')
                      setAnalysis(null)
                      setError('')
                    }}
                    className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400"
                  >
                    Reset
                  </button>
                </div>
                {error && <div className="mt-4 rounded-3xl bg-red-500/10 px-4 py-3 text-sm text-red-300 ring-1 ring-red-500/20">{error}</div>}
              </div>

              <div className="space-y-6">
                <div className="rounded-[2rem] border border-slate-800 bg-[#0B1220]/95 p-6 shadow-inner shadow-slate-950/20 ring-1 ring-white/10">
                  <h2 className="text-xl font-semibold text-white">AI Analysis</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {[
                      { label: 'Quality Score', value: analysis?.overall_score ?? '–' },
                      { label: 'Bug Detection', value: analysis?.bugs_detected ? 'Found' : 'None' },
                      { label: 'Time Complexity', value: analysis?.time_complexity ?? 'O(n)' },
                      { label: 'Space Complexity', value: analysis?.space_complexity ?? 'O(n)' },
                    ].map((item) => (
                      <div key={item.label} className="rounded-3xl bg-slate-950/80 p-4">
                        <p className="text-sm text-slate-400">{item.label}</p>
                        <p className="mt-3 text-2xl font-semibold text-white">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[2rem] border border-slate-800 bg-[#0B1220]/95 p-6 shadow-inner shadow-slate-950/20 ring-1 ring-white/10">
                  <h2 className="text-xl font-semibold text-white">Detailed insights</h2>
                  <div className="mt-6 space-y-4">
                    {[
                      { title: 'Optimization Suggestions', value: analysis?.optimization_suggestions || 'AI suggestions will appear here.' },
                      { title: 'Security Issues', value: analysis?.security_issues || 'No issues detected.' },
                      { title: 'Refactored Version', value: afterCode },
                    ].map((item) => (
                      <div key={item.title} className="rounded-3xl bg-slate-950/80 p-4">
                        <p className="text-sm text-slate-400">{item.title}</p>
                        <p className="mt-3 text-sm text-slate-300 whitespace-pre-wrap">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
