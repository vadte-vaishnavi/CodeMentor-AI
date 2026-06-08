import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './context/store'
import { authService } from './services'
import { AIMentorPage } from './pages/AIMentorPage'
import { AnalyticsPage } from './pages/Dashboard'
import { CodeReviewPage } from './pages/CodeAnalysis'
import { InterviewCoachPage } from './pages/InterviewCoach'
import { CareerCopilotPage } from './pages/CareerCopilot'
import { ProjectBuilderPage } from './pages/ProjectBuilder'
import { LearningRoadmapPage } from './pages/LearningRoadmap'
import { SettingsPage } from './pages/Settings'
import { ResumeCheckerPage } from './pages/ResumeChecker'
import { LoginPage, RegisterPage } from './pages/Auth'

const ProtectedRoute = ({ children }) => {
  const accessToken = useAuthStore((state) => state.accessToken)
  return accessToken ? children : <Navigate to="/login" replace />
}

const NotFoundPage = () => (
  <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex items-center justify-center px-6 py-20">
    <div className="max-w-2xl rounded-[2rem] border border-slate-800 bg-[#101426] p-10 shadow-2xl shadow-slate-950/40">
      <h1 className="text-5xl font-bold mb-4 text-white">404</h1>
      <p className="text-lg text-slate-400 mb-8">The page you are looking for cannot be found.</p>
      <Navigate to="/" replace />
    </div>
  </div>
)

function App() {
  const accessToken = useAuthStore((state) => state.accessToken)
  const user = useAuthStore((state) => state.user)
  const setUser = useAuthStore((state) => state.setUser)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!accessToken || user) return

    const loadCurrentUser = async () => {
      setLoading(true)
      try {
        const response = await authService.getCurrentUser()
        setUser(response.data)
      } catch (err) {
        console.warn('Unable to load current user', err)
      } finally {
        setLoading(false)
      }
    }

    loadCurrentUser()
  }, [accessToken, user, setUser])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] text-white">
        <div className="rounded-3xl bg-[#101426] p-8 shadow-2xl">
          <p className="text-lg font-medium">Loading your workspace...</p>
        </div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AIMentorPage />} />
        <Route path="/dashboard" element={<Navigate to="/analytics" replace />} />
        <Route path="/analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />
        <Route path="/code-review" element={<ProtectedRoute><CodeReviewPage /></ProtectedRoute>} />
        <Route path="/code-analysis" element={<Navigate to="/code-review" replace />} />
        <Route path="/interview-coach" element={<ProtectedRoute><InterviewCoachPage /></ProtectedRoute>} />
        <Route path="/career-copilot" element={<ProtectedRoute><CareerCopilotPage /></ProtectedRoute>} />
        <Route path="/project-builder" element={<ProtectedRoute><ProjectBuilderPage /></ProtectedRoute>} />
        <Route path="/learning-roadmap" element={<ProtectedRoute><LearningRoadmapPage /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
        <Route path="/resume-checker" element={<ProtectedRoute><ResumeCheckerPage /></ProtectedRoute>} />
        <Route path="/login" element={accessToken ? <Navigate to="/analytics" replace /> : <LoginPage />} />
        <Route path="/register" element={accessToken ? <Navigate to="/analytics" replace /> : <RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
