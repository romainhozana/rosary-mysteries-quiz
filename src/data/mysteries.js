import joyfulIcon from '../assets/icons/mystery-joyful.svg'
import sorrowfulIcon from '../assets/icons/mystery-sorrowful.svg'
import gloriousIcon from '../assets/icons/mystery-glorious.svg'
import luminousIcon from '../assets/icons/mystery-luminous.svg'

function mystery(title, accepted, fruit) {
  return { title, accepted: [title, ...accepted], fruit }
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
      mystery("L'Annonciation", ['Annonciation'], "L'humilité"),
      mystery('La Visitation', ['Visitation'], 'La charité fraternelle'),
      mystery('La Nativité', ['Nativité', 'Naissance de Jésus', 'Noël'], "L'esprit de pauvreté"),
      mystery(
        'La Présentation de Jésus au Temple',
        ['Présentation', 'Présentation au Temple', 'Présentation de Jésus'],
        "La pureté et l'esprit d'obéissance"
      ),
      mystery(
        'Le Recouvrement de Jésus au Temple',
        ['Recouvrement', 'Recouvrement au Temple', 'Jésus retrouvé au Temple'],
        'La recherche de Dieu en tout'
      ),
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
      mystery(
        'Le Baptême de Jésus au Jourdain',
        ['Baptême', 'Baptême de Jésus', 'Baptême au Jourdain'],
        'La fidélité aux promesses de notre baptême'
      ),
      mystery(
        'Les Noces de Cana',
        ['Noces de Cana', 'Cana', 'Mariage de Cana'],
        'La confiance en Marie'
      ),
      mystery(
        "L'annonce du Royaume de Dieu et l'appel à la conversion",
        ['Annonce du Royaume de Dieu', 'Annonce du Royaume', "Appel à la conversion"],
        'La conversion des cœurs'
      ),
      mystery('La Transfiguration', ['Transfiguration'], "La grâce d'une vie intérieure"),
      mystery(
        "L'institution de l'Eucharistie",
        ['Institution de l’Eucharistie', 'Eucharistie', 'Dernière Cène', 'Cène'],
        "L'amour de l'Eucharistie"
      ),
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
      mystery(
        "L'Agonie de Jésus au jardin des Oliviers",
        ['Agonie', 'Agonie de Jésus', 'Jardin des Oliviers', 'Agonie au jardin des Oliviers'],
        'Le regret de nos péchés'
      ),
      mystery('La Flagellation', ['Flagellation'], 'La maîtrise des sens'),
      mystery(
        "Le Couronnement d'épines",
        ["Couronnement d'épines"],
        "L'humilité et le pardon de nos péchés d'orgueil"
      ),
      mystery(
        'Le Portement de croix',
        ['Portement de croix', 'Portement de la croix'],
        'La patience dans les épreuves'
      ),
      mystery(
        'La Crucifixion et la mort de Jésus',
        ['Crucifixion', 'Mort de Jésus', 'Mort de Jésus sur la croix', 'Crucifixion et mort de Jésus'],
        'La soif du salut des âmes'
      ),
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
      mystery('La Résurrection', ['Résurrection'], 'La foi et la conversion des cœurs'),
      mystery("L'Ascension", ['Ascension'], "L'espérance et le désir du Ciel"),
      mystery('La Pentecôte', ['Pentecôte'], 'La charité et le zèle apostolique'),
      mystery(
        'L’Assomption de Marie',
        ['Assomption', 'Assomption de Marie'],
        "La grâce d'une bonne mort et la dévotion filiale à Marie"
      ),
      mystery(
        'Le Couronnement de Marie au ciel',
        ['Couronnement de Marie', 'Couronnement de Marie au ciel', 'Couronnement de la Vierge'],
        'La persévérance finale et la confiance en Marie'
      ),
    ],
  },
]

export const ORDINALS = ['premier', 'deuxième', 'troisième', 'quatrième', 'cinquième']
