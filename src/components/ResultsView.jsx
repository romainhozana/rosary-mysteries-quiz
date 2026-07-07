export default function ResultsView({ results, onRetry, onHome }) {
  const score = results.filter(r => r.isCorrect).length
  const total = results.length
  const missed = results.filter(r => !r.isCorrect)
  const pct = Math.round((score / total) * 100)

  let message
  if (pct === 100) message = 'Parfait !'
  else if (pct >= 80) message = 'Très bien !'
  else if (pct >= 60) message = 'Pas mal !'
  else message = 'Continue, ça viendra !'

  return (
    <div className="flex flex-col">
      <h2 className="text-2xl font-bold text-slate-800 text-center mt-4">{message}</h2>

      <div className="text-center my-6">
        <span className="text-6xl font-bold text-rosary-medium">{score}</span>
        <span className="text-2xl text-stone-400"> / {total}</span>
      </div>

      {missed.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm p-5 mb-6">
          <p className="text-sm font-semibold text-rosary-medium mb-3">À revoir :</p>
          <ul className="space-y-2">
            {missed.map(({ question }, i) => (
              <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                <span className="text-rosary-medium shrink-0 mt-0.5">•</span>
                <span>
                  {question.prompt}
                  <span className="block text-stone-400">Réponse : {question.answer}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-3">
        <button
          onClick={onRetry}
          className="w-full py-3 bg-rosary-medium hover:bg-rosary-focus text-white font-semibold rounded-xl transition-colors"
        >
          Recommencer
        </button>
        <button
          onClick={onHome}
          className="w-full py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold rounded-xl transition-colors"
        >
          Retour au parcours
        </button>
      </div>
    </div>
  )
}
