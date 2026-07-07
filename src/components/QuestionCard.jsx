import { useState } from 'react'
import { playCorrect, playIncorrect } from '../utils/sound'

export default function QuestionCard({ question, onNext }) {
  const [selected, setSelected] = useState(null)

  function handleSelect(option) {
    if (selected) return
    setSelected(option)
    if (option === question.answer) playCorrect()
    else playIncorrect()
  }

  function handleContinue() {
    onNext(selected === question.answer)
    setSelected(null)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <p className="text-lg font-semibold text-slate-800 leading-snug">{question.prompt}</p>
      </div>

      <div className="flex flex-col gap-3">
        {question.options.map(option => {
          const isSelected = selected === option
          const isCorrectOption = option === question.answer
          let style = 'bg-white border-2 border-stone-200 text-slate-700'
          if (selected) {
            if (isCorrectOption) {
              style = 'bg-green-correct-soft border-2 border-green-correct text-green-correct'
            } else if (isSelected) {
              style = 'bg-orange-incorrect-soft border-2 border-orange-incorrect text-orange-incorrect'
            } else {
              style = 'bg-white border-2 border-stone-100 text-stone-400'
            }
          }
          return (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              disabled={!!selected}
              className={`w-full text-left px-5 py-4 rounded-2xl font-medium transition-colors ${style}`}
            >
              {option}
            </button>
          )
        })}
      </div>

      {selected && (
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
