import { ORDINALS } from '../data/mysteries'
import { shuffle, pickRandom } from './shuffle'

function makeOrderQuestion(family, index) {
  const correct = family.mysteries[index]
  const distractors = pickRandom(
    family.mysteries.filter(m => m !== correct),
    3
  )
  return {
    id: `${family.id}-order-${index}`,
    kind: 'question',
    format: 'mcq',
    familyId: family.id,
    prompt: `Quel est le ${ORDINALS[index]} mystère ${family.name} ?`,
    options: shuffle([correct.title, ...distractors.map(m => m.title)]),
    answer: correct.title,
  }
}

function makeOpenQuestion(family, index) {
  const correct = family.mysteries[index]
  return {
    id: `${family.id}-open-${index}`,
    kind: 'question',
    format: 'open',
    familyId: family.id,
    prompt: `Quel est le ${ORDINALS[index]} mystère ${family.name} ?`,
    answer: correct.title,
    accepted: correct.accepted,
  }
}

function makeThemeQuestion(family, families) {
  const distractors = families.filter(f => f.id !== family.id).map(f => f.theme)
  return {
    id: `${family.id}-theme`,
    kind: 'question',
    format: 'mcq',
    familyId: family.id,
    prompt: `De quelle partie de la vie de Jésus parlent les mystères ${family.name} ?`,
    options: shuffle([family.theme, ...distractors]),
    answer: family.theme,
  }
}

function allMysteriesFlat(families) {
  return families.flatMap(family => family.mysteries)
}

function makeFruitQuestion(target, pool) {
  const distractors = pickRandom(
    pool.filter(m => m.fruit !== target.fruit),
    3
  )
  return {
    id: `fruit-${target.title}`,
    kind: 'question',
    format: 'mcq',
    prompt: `Quel est le fruit du mystère "${target.title}" ?`,
    options: shuffle([target.fruit, ...distractors.map(m => m.fruit)]),
    answer: target.fruit,
  }
}

export function buildFamilyLesson(family, families) {
  const orderQuestions = shuffle(family.mysteries.map((_, i) => i)).map(i =>
    makeOrderQuestion(family, i)
  )
  const questions = [...orderQuestions, makeThemeQuestion(family, families)]
  return shuffle(questions)
}

const SESSION_LENGTH = 6

export function buildMixedLesson(families) {
  const orderQuestions = families.flatMap(family =>
    family.mysteries.map((_, i) => makeOrderQuestion(family, i))
  )
  const themeQuestions = families.map(family => makeThemeQuestion(family, families))
  return pickRandom([...orderQuestions, ...themeQuestions], SESSION_LENGTH)
}

export function buildOpenLesson(families) {
  const questions = families.flatMap(family =>
    family.mysteries.map((_, i) => makeOpenQuestion(family, i))
  )
  return pickRandom(questions, SESSION_LENGTH)
}

export function buildFruitsLesson(families) {
  const pool = allMysteriesFlat(families)

  const introQuestion = {
    id: 'fruits-intro-vf',
    kind: 'question',
    format: 'mcq',
    prompt: "Il y a une liste officielle des fruits des mystères dont il ne faut pas s'écarter.",
    options: ['Vrai', 'Faux'],
    answer: 'Faux',
  }

  const infoStep = {
    id: 'fruits-info',
    kind: 'info',
    title: 'Les fruits, une invitation à la méditation',
    body: "Chaque mystère est traditionnellement associé à un « fruit » : une vertu ou une disposition intérieure à demander en le priant. Mais il n'existe pas de liste officielle et figée — les fruits varient selon les auteurs spirituels, et tu peux toi-même en découvrir de nouveaux au fil de ta méditation. Ceux proposés ici sont une piste parmi d'autres, pas une réponse à réciter par cœur !",
  }

  const fruitQuestions = pickRandom(pool, SESSION_LENGTH).map(m => makeFruitQuestion(m, pool))

  return [introQuestion, infoStep, ...fruitQuestions]
}
