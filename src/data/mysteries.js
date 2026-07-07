import joyfulIcon from '../assets/icons/mystery-joyful.svg'
import sorrowfulIcon from '../assets/icons/mystery-sorrowful.svg'
import gloriousIcon from '../assets/icons/mystery-glorious.svg'
import luminousIcon from '../assets/icons/mystery-luminous.svg'

function mystery(title, accepted) {
  return { title, accepted: [title, ...accepted] }
}

export const FAMILIES = [
  {
    id: 'joyeux',
    name: 'Joyeux',
    theme: "L'enfance de Jésus",
    icon: joyfulIcon,
    color: '#EE9D2B',
    colorSoft: '#FFF4D5',
    mysteries: [
      mystery("L'Annonciation", ['Annonciation']),
      mystery('La Visitation', ['Visitation']),
      mystery('La Nativité', ['Nativité', 'Naissance de Jésus', 'Noël']),
      mystery('La Présentation de Jésus au Temple', ['Présentation', 'Présentation au Temple', 'Présentation de Jésus']),
      mystery('Le Recouvrement de Jésus au Temple', ['Recouvrement', 'Recouvrement au Temple', 'Jésus retrouvé au Temple']),
    ],
  },
  {
    id: 'lumineux',
    name: 'Lumineux',
    theme: 'La vie publique de Jésus',
    icon: luminousIcon,
    color: '#0894B3',
    colorSoft: '#E7F9FB',
    mysteries: [
      mystery('Le Baptême de Jésus au Jourdain', ['Baptême', 'Baptême de Jésus', 'Baptême au Jourdain']),
      mystery('Les Noces de Cana', ['Noces de Cana', 'Cana', 'Mariage de Cana']),
      mystery("L'annonce du Royaume de Dieu et l'appel à la conversion", [
        'Annonce du Royaume de Dieu',
        'Annonce du Royaume',
        "Appel à la conversion",
      ]),
      mystery('La Transfiguration', ['Transfiguration']),
      mystery("L'institution de l'Eucharistie", [
        'Institution de l’Eucharistie',
        'Eucharistie',
        'Dernière Cène',
        'Cène',
      ]),
    ],
  },
  {
    id: 'douloureux',
    name: 'Douloureux',
    theme: 'La Passion de Jésus',
    icon: sorrowfulIcon,
    color: '#AE0A4B',
    colorSoft: '#FDEEED',
    mysteries: [
      mystery("L'Agonie de Jésus au jardin des Oliviers", [
        'Agonie',
        'Agonie de Jésus',
        'Jardin des Oliviers',
        'Agonie au jardin des Oliviers',
      ]),
      mystery('La Flagellation', ['Flagellation']),
      mystery("Le Couronnement d'épines", ["Couronnement d'épines"]),
      mystery('Le Portement de croix', ['Portement de croix', 'Portement de la croix']),
      mystery('La Crucifixion et la mort de Jésus', [
        'Crucifixion',
        'Mort de Jésus',
        'Mort de Jésus sur la croix',
        'Crucifixion et mort de Jésus',
      ]),
    ],
  },
  {
    id: 'glorieux',
    name: 'Glorieux',
    theme: 'La Résurrection et la gloire de Jésus et de Marie',
    icon: gloriousIcon,
    color: '#E7810A',
    colorSoft: '#FFF0D6',
    mysteries: [
      mystery('La Résurrection', ['Résurrection']),
      mystery("L'Ascension", ['Ascension']),
      mystery('La Pentecôte', ['Pentecôte']),
      mystery('L’Assomption de Marie', ['Assomption', 'Assomption de Marie']),
      mystery('Le Couronnement de Marie au ciel', [
        'Couronnement de Marie',
        'Couronnement de Marie au ciel',
        'Couronnement de la Vierge',
      ]),
    ],
  },
]

export const ORDINALS = ['premier', 'deuxième', 'troisième', 'quatrième', 'cinquième']
