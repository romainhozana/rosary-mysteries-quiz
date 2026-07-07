export default function QuizCard({ title, subtitle, icon, emoji = '📖', color, colorSoft, stars = 0, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 bg-white rounded-2xl shadow-sm p-4 text-left hover:-translate-y-0.5 transition-transform"
    >
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
        style={{ backgroundColor: colorSoft, border: `2px solid ${color}` }}
      >
        {icon ? <img src={icon} alt="" className="w-7 h-7" /> : <span className="text-2xl">{emoji}</span>}
      </div>
      <div className="flex-1">
        <p className="font-semibold text-slate-800">{title}</p>
        <p className="text-sm text-stone-500">{subtitle}</p>
      </div>
      {stars > 0 && (
        <div className="flex gap-0.5 shrink-0" aria-label={`${stars} étoiles`}>
          {[1, 2, 3].map(i => (
            <span key={i} className={i <= stars ? 'opacity-100' : 'opacity-20'}>
              ⭐
            </span>
          ))}
        </div>
      )}
    </button>
  )
}
