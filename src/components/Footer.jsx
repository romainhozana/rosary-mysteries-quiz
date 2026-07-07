import rosarioByHozana from '../assets/icons/rosario-by-hozana.svg'

export default function Footer() {
  return (
    <div className="flex flex-col items-center gap-3 pt-10 pb-4">
      <p className="text-xs text-stone-400">Un projet porté par</p>
      <img src={rosarioByHozana} alt="Rosario, par Hozana" className="h-9 w-auto" />
    </div>
  )
}
