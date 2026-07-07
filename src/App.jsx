import { useState } from 'react'
import './index.css'
import { FAMILIES } from './data/mysteries'
import { useProgress } from './hooks/useProgress'
import { buildFamilyLesson, buildMixedLesson, buildOpenLesson, buildFruitsLesson } from './utils/lesson'
import OnboardingView from './components/OnboardingView'
import HomeView from './components/HomeView'
import LessonView from './components/LessonView'
import ResultsView from './components/ResultsView'

const ONBOARDING_KEY = 'quiz-mysteres-rosaire-onboarding'

function buildLesson(lessonId) {
  if (lessonId === 'mixed') return buildMixedLesson(FAMILIES)
  if (lessonId === 'open') return buildOpenLesson(FAMILIES)
  if (lessonId === 'fruits') return buildFruitsLesson(FAMILIES)
  const family = FAMILIES.find(f => f.id === lessonId)
  return buildFamilyLesson(family, FAMILIES)
}

function lessonTitle(lessonId) {
  if (lessonId === 'mixed') return 'Tous les mystères'
  if (lessonId === 'open') return 'Réponse libre'
  if (lessonId === 'fruits') return 'Fruits des mystères'
  return `Mystères ${FAMILIES.find(f => f.id === lessonId).name}`
}

export default function App() {
  const progress = useProgress()
  const [onboardingDone, setOnboardingDone] = useState(() => !!localStorage.getItem(ONBOARDING_KEY))
  const [view, setView] = useState('home')
  const [lessonId, setLessonId] = useState(null)
  const [questions, setQuestions] = useState([])
  const [results, setResults] = useState(null)

  function completeOnboarding() {
    localStorage.setItem(ONBOARDING_KEY, 'done')
    setOnboardingDone(true)
  }

  function startLesson(id) {
    setLessonId(id)
    setQuestions(buildLesson(id))
    setResults(null)
    setView('lesson')
  }

  function completeLesson(lessonResults) {
    const score = lessonResults.filter(r => r.isCorrect).length
    progress.recordResult(lessonId, score, lessonResults.length)
    setResults(lessonResults)
    setView('results')
  }

  if (!onboardingDone) {
    return (
      <div className="min-h-screen app-gradient-bg">
        <OnboardingView onStart={completeOnboarding} />
      </div>
    )
  }

  return (
    <div className="min-h-screen app-gradient-bg">
      <div className="max-w-md mx-auto px-4 py-6 pb-16">
        {view === 'home' && <HomeView progress={progress} onSelectLesson={startLesson} />}
        {view === 'lesson' && (
          <LessonView
            title={lessonTitle(lessonId)}
            questions={questions}
            onBack={() => setView('home')}
            onComplete={completeLesson}
          />
        )}
        {view === 'results' && results && (
          <ResultsView
            results={results}
            onRetry={() => startLesson(lessonId)}
            onHome={() => setView('home')}
          />
        )}
      </div>
    </div>
  )
}
