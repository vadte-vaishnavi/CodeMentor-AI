import React, { useState } from 'react'
import { Layout } from '../components/Layout'
import { resumeService } from '../services'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/legacy/build/pdf'
import pdfjsWorker from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'
import mammoth from 'mammoth'

GlobalWorkerOptions.workerSrc = pdfjsWorker

const extractTextFromFile = async (file) => {
  const fileName = file.name.toLowerCase()

  if (fileName.endsWith('.pdf')) {
    const arrayBuffer = await file.arrayBuffer()
    const pdf = await getDocument({ data: arrayBuffer }).promise
    let text = ''
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
      const page = await pdf.getPage(pageNum)
      const content = await page.getTextContent()
      const pageText = content.items.map((item) => item.str).join(' ')
      text += `${pageText}\n\n`
    }
    return text.trim()
  }

  if (fileName.endsWith('.docx')) {
    const arrayBuffer = await file.arrayBuffer()
    const { value } = await mammoth.extractRawText({ arrayBuffer })
    return value.trim()
  }

  if (fileName.endsWith('.txt') || fileName.endsWith('.md') || file.type.startsWith('text/')) {
    return await file.text()
  }

  throw new Error('File type not supported. Use PDF, DOCX, TXT, or MD.')
}

export const ResumeCheckerPage = () => {
  const [resumeText, setResumeText] = useState('')
  const [jobTarget, setJobTarget] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [fileError, setFileError] = useState('')
  const [isDragActive, setIsDragActive] = useState(false)

  const readResumeFile = async (file) => {
    setError('')
    setFileError('')

    try {
      const text = await extractTextFromFile(file)
      setResumeText(text)
    } catch (err) {
      setFileError(err.message || 'Unable to read the selected file. Please try a different resume file.')
    }
  }

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    await readResumeFile(file)
  }

  const handleDragOver = (event) => {
    event.preventDefault()
    setIsDragActive(true)
  }

  const handleDragLeave = () => {
    setIsDragActive(false)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragActive(false)
    const file = event.dataTransfer.files?.[0]
    if (!file) return
    readResumeFile(file)
  }

  const handleCheck = async () => {
    if (!resumeText.trim()) {
      setError('Please paste or upload your resume content first.')
      return
    }

    setLoading(true)
    setError('')
    setFileError('')

    try {
      const response = await resumeService.checkResume(resumeText, jobTarget)
      setResult(response.data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Unable to check resume right now. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setResumeText('')
    setJobTarget('')
    setResult(null)
    setError('')
    setFileError('')
  }

  return (
    <Layout>
      <div className="space-y-8">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-500 to-sky-600 p-8 text-white shadow-2xl">
          <h1 className="text-4xl font-bold">ATS Resume Checker</h1>
          <p className="mt-3 max-w-3xl text-slate-100/90 text-base sm:text-lg">
            Upload or paste your resume and get instant, actionable feedback for ATS keyword match, structure, and readability.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl bg-white dark:bg-dark-800 p-6 shadow-xl ring-1 ring-slate-200/80 dark:ring-white/10">
            <div className="grid gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Target role or job focus</label>
                <input
                  value={jobTarget}
                  onChange={(e) => setJobTarget(e.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-200 dark:border-dark-700 dark:bg-dark-900 dark:text-slate-100"
                  placeholder="e.g. Frontend Developer, Software Engineer, Data Analyst"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Upload or drop a resume file</label>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative group flex flex-col items-center justify-center gap-3 rounded-3xl border-2 px-4 py-10 text-center transition ${
                    isDragActive
                      ? 'border-primary-500 bg-primary-50/60 dark:border-cyan-400 dark:bg-cyan-500/10'
                      : 'border-dashed border-slate-300 bg-slate-50 hover:border-primary-500 dark:border-dark-700 dark:bg-dark-900'
                  }`}
                >
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Drag and drop a PDF, DOCX, TXT or MD file here</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">or click to browse files</p>
                  <input
                    type="file"
                    accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,text/markdown"
                    onChange={handleFileUpload}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </div>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Supported: PDF, DOCX, TXT and Markdown files. Text is extracted automatically.
                </p>
                {fileError && <div className="mt-3 rounded-3xl bg-amber-100 px-4 py-3 text-sm text-amber-700 ring-1 ring-amber-200">{fileError}</div>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Resume content</label>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  className="min-h-[320px] w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm leading-relaxed text-slate-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-200 dark:border-dark-700 dark:bg-dark-900 dark:text-slate-100"
                  placeholder="Paste your resume text here..."
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleCheck}
                  disabled={loading}
                  className="rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? 'Checking...' : 'Check Resume'}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 dark:border-dark-700 dark:text-slate-200"
                >
                  Reset
                </button>
              </div>

              {error && <div className="rounded-3xl bg-red-100 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">{error}</div>}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl bg-white dark:bg-dark-800 p-6 shadow-xl ring-1 ring-slate-200/80 dark:ring-white/10">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">What this checks</h2>
              <ul className="space-y-3 text-slate-600 dark:text-slate-300 text-sm">
                <li>• ATS keyword match based on your target role</li>
                <li>• Section structure, headers, and layout clarity</li>
                <li>• Bullet strength, action verbs, and measurable results</li>
                <li>• Readability and formatting for automated parsers</li>
              </ul>
            </div>

            <div className="rounded-3xl bg-slate-950/95 p-6 text-white shadow-2xl ring-1 ring-white/10">
              <h2 className="text-xl font-bold mb-3">Resume optimization tips</h2>
              <ul className="space-y-3 text-sm leading-7 text-slate-200">
                <li>• Add a clear headline and target role at the top.</li>
                <li>• Use bullet points to highlight achievements, not responsibilities.</li>
                <li>• Include keywords from the job description naturally.</li>
                <li>• Keep formatting simple so ATS can read every section.</li>
              </ul>
            </div>
          </div>
        </div>

        {result && (
          <div className="rounded-3xl bg-white dark:bg-dark-800 p-6 shadow-xl ring-1 ring-slate-200/80 dark:ring-white/10">
            <h2 className="text-2xl font-bold mb-4">Resume Feedback</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-100 p-4 dark:bg-dark-900">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">ATS score</p>
                <p className="mt-3 text-4xl font-bold text-slate-900 dark:text-white">{result.score ?? '85'}</p>
              </div>
              <div className="rounded-3xl bg-slate-100 p-4 dark:bg-dark-900">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Quick suggestions</p>
                <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">{result.tips ?? 'Use clear headers and prioritize achievements.'}</p>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Highlights</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{result.feedback ?? 'Nice resume structure. Add more keywords related to your target role.'}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
