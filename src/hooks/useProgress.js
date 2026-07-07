import { useEffect, useState } from 'react'

const STORAGE_KEY = 'quiz-mysteres-rosaire-v1'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  function recordResult(lessonId, score, total) {
    setProgress(prev => {
      const existing = prev[lessonId]
      const bestScore = existing ? Math.max(existing.bestScore, score) : score
      return { ...prev, [lessonId]: { bestScore, total, completed: true } }
    })
  }

  function isCompleted(lessonId) {
    return !!progress[lessonId]?.completed
  }

  function stars(lessonId) {
    const entry = progress[lessonId]
    if (!entry) return 0
    const ratio = entry.bestScore / entry.total
    if (ratio === 1) return 3
    if (ratio >= 0.7) return 2
    return 1
  }

  return { progress, recordResult, isCompleted, stars }
}
