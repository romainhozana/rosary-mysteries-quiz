import { useState } from 'react'
import QuestionCard from './QuestionCard'
import OpenQuestionCard from './OpenQuestionCard'

export default function LessonView({ title, questions, onBack, onComplete }) {
  const [current, setCurrent] = useState(0)
  const [results, setResults] = useState([])

  function handleNext(isCorrect) {
    const updated = [...results, { question: questions[current], isCorrect }]
    setResults(updated)
    if (current + 1 >= questions.length) {
      onComplete(updated)
    } else {
      setCurrent(current + 1)
    }
  }

  const progressPct = (current / questions.length) * 100

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <button onClick={onBack} className="text-stone-400 hover:text-stone-600 text-lg">
          ←
        </button>
        <span className="text-sm text-stone-500 font-semibold">{title}</span>
        <span className="text-sm text-stone-500 font-medium">
          {current + 1} / {questions.length}
        </span>
      </div>

      <div className="w-full bg-stone-200 rounded-full h-2 mb-8">
        <div
          className="bg-rosary-medium h-2 rounded-full transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {questions[current].format === 'open' ? (
        <OpenQuestionCard key={current} question={questions[current]} onNext={handleNext} />
      ) : (
        <QuestionCard key={current} question={questions[current]} onNext={handleNext} />
      )}
    </div>
  )
}
