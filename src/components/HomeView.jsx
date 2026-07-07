import { FAMILIES } from '../data/mysteries'
import QuizCard from './QuizCard'
import Footer from './Footer'

export default function HomeView({ progress, onSelectLesson }) {
  return (
    <div className="flex flex-col pt-8">
      <div className="w-full text-center mb-10">
        <p className="text-xs font-bold text-rosary-medium uppercase tracking-widest mb-2">
          Rosaire
        </p>
        <h1 className="text-3xl font-bold text-slate-800">Les mystères du rosaire</h1>
        <p className="text-sm text-stone-500 mt-2">Apprends les 20 mystères, un quiz à la fois</p>
      </div>

      <section className="mb-8">
        <h2 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-3">
          Niveau facile
        </h2>
        <div className="flex flex-col gap-3">
          {FAMILIES.map(family => (
            <QuizCard
              key={family.id}
              title={`Mystères ${family.name}`}
              subtitle="QCM · 6 questions"
              icon={family.icon}
              color={family.color}
              colorSoft={family.colorSoft}
              stars={progress.stars(family.id)}
              onClick={() => onSelectLesson(family.id)}
            />
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-3">
          Niveau intermédiaire
        </h2>
        <div className="flex flex-col gap-3">
          <QuizCard
            title="Tous les mystères"
            subtitle="QCM · 6 questions au hasard, les 4 familles mélangées"
            color="#63003D"
            colorSoft="#F6D9D0"
            stars={progress.stars('mixed')}
            onClick={() => onSelectLesson('mixed')}
          />
          <QuizCard
            title="Fruits des mystères"
            subtitle="QCM · 6 questions au hasard sur les 20 fruits"
            emoji="🍇"
            color="#CA79F6"
            colorSoft="#F0D1FF"
            stars={progress.stars('fruits')}
            onClick={() => onSelectLesson('fruits')}
          />
        </div>
      </section>

      <section>
        <h2 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-3">
          Niveau avancé
        </h2>
        <div className="flex flex-col gap-3">
          <QuizCard
            title="Réponse libre"
            subtitle="6 questions au hasard · écris la réponse, sans les choix"
            color="#FA6108"
            colorSoft="#FFF0D6"
            stars={progress.stars('open')}
            onClick={() => onSelectLesson('open')}
          />
        </div>
      </section>

      <Footer />
    </div>
  )
}
