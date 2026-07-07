import rosaryLogo from '../assets/icons/rosary-logo.svg'

export default function OnboardingView({ onStart }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <img src={rosaryLogo} alt="" className="w-24 h-24 mb-8" />

      <p className="text-xs font-bold text-rosary-medium uppercase tracking-widest mb-3">
        Bienvenue
      </p>
      <h1 className="text-3xl font-bold text-slate-800 leading-snug mb-4">
        Connaissez-vous bien
        <br />
        les mystères du Rosaire ?
      </h1>
      <p className="text-base text-stone-500 mb-10 max-w-xs">
        Faites le test ! Apprenez les 20 mystères pas à pas, à votre rythme.
      </p>

      <button
        onClick={onStart}
        className="w-full max-w-xs py-4 bg-rosary-medium hover:bg-rosary-focus text-white font-bold rounded-2xl transition-colors shadow-md"
      >
        Faire le test
      </button>
    </div>
  )
}
