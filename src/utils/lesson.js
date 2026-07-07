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
    format: 'mcq',
    familyId: family.id,
    prompt: `De quelle partie de la vie de Jésus parlent les mystères ${family.name} ?`,
    options: shuffle([family.theme, ...distractors]),
    answer: family.theme,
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
