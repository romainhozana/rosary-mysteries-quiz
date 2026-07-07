import { useState } from 'react'
import QuestionCard from './QuestionCard'
import OpenQuestionCard from './OpenQuestionCard'
import InfoStep from './InfoStep'

export default function LessonView({ title, questions, onBack, onComplete }) {
  const [current, setCurrent] = useState(0)
  const [results, setResults] = useState([])

  const step = questions[current]
  const countableTotal = questions.filter(q => q.kind !== 'info').length
  const countablePosition = questions.slice(0, current + 1).filter(q => q.kind !== 'info').length
  const completedCountable = questions.slice(0, current).filter(q => q.kind !== 'info').length
  const progressPct = (completedCountable / countableTotal) * 100

  function advance(updatedResults) {
    if (current + 1 >= questions.length) {
      onComplete(updatedResults)
    } else {
      setCurrent(current + 1)
    }
  }

  function handleNext(isCorrect) {
    const updated = [...results, { question: step, isCorrect }]
    setResults(updated)
    advance(updated)
  }

  function handleInfoContinue() {
    advance(results)
  }

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <button onClick={onBack} className="text-stone-400 hover:text-stone-600 text-lg">
          ←
        </button>
        <span className="text-sm text-stone-500 font-semibold">{title}</span>
        <span className="text-sm text-stone-500 font-medium">
          {step.kind === 'info' ? 'À propos' : `${countablePosition} / ${countableTotal}`}
        </span>
      </div>

      <div className="w-full bg-stone-200 rounded-full h-2 mb-8">
        <div
          className="bg-rosary-medium h-2 rounded-full transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {step.kind === 'info' ? (
        <InfoStep key={current} title={step.title} body={step.body} onContinue={handleInfoContinue} />
      ) : step.format === 'open' ? (
        <OpenQuestionCard key={current} question={step} onNext={handleNext} />
      ) : (
        <QuestionCard key={current} question={step} onNext={handleNext} />
      )}
    </div>
  )
}
