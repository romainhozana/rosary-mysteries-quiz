export default function InfoStep({ title, body, onContinue }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-3">
        <p className="text-3xl">🍇</p>
        <p className="text-lg font-semibold text-slate-800 leading-snug">{title}</p>
        <p className="text-sm text-stone-500 leading-relaxed">{body}</p>
      </div>

      <button
        onClick={onContinue}
        className="w-full py-4 bg-rosary-medium hover:bg-rosary-focus text-white font-bold rounded-2xl transition-colors"
      >
        J'ai compris
      </button>
    </div>
  )
}
