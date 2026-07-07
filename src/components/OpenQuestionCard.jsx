import { useState } from 'react'
import { isAnswerAccepted } from '../utils/match'
import { playCorrect, playIncorrect } from '../utils/sound'

export default function OpenQuestionCard({ question, onNext }) {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (submitted || !value.trim()) return
    const correct = isAnswerAccepted(value, question.accepted)
    setIsCorrect(correct)
    setSubmitted(true)
    if (correct) playCorrect()
    else playIncorrect()
  }

  function handleContinue() {
    onNext(isCorrect)
    setValue('')
    setSubmitted(false)
  }

  let inputStyle = 'border-stone-200 focus:border-rosary-medium'
  if (submitted) {
    inputStyle = isCorrect
      ? 'bg-green-correct-soft border-green-correct text-green-correct'
      : 'bg-orange-incorrect-soft border-orange-incorrect text-orange-incorrect'
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <p className="text-lg font-semibold text-slate-800 leading-snug">{question.prompt}</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          disabled={submitted}
          placeholder="Écris ta réponse..."
          autoFocus
          className={`w-full px-5 py-4 rounded-2xl font-medium border-2 outline-none transition-colors ${inputStyle}`}
        />

        {!submitted && (
          <button
            type="submit"
            disabled={!value.trim()}
            className="w-full py-4 bg-rosary-medium hover:bg-rosary-focus disabled:opacity-40 text-white font-bold rounded-2xl transition-colors"
          >
            Valider
          </button>
        )}
      </form>

      {submitted && !isCorrect && (
        <p className="text-sm text-stone-500 px-1">
          Réponse attendue : <span className="font-semibold text-slate-700">{question.answer}</span>
        </p>
      )}

      {submitted && (
        <button
          onClick={handleContinue}
          className="w-full py-4 bg-rosary-medium hover:bg-rosary-focus text-white font-bold rounded-2xl transition-colors"
        >
          Continuer
        </button>
      )}
    </div>
  )
}
