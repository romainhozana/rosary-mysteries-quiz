const LEADING_ARTICLES = /^(le|la|les|l|un|une|des|du|de)\s+/
const COMBINING_DIACRITICS = /[̀-ͯ]/g

function normalize(str) {
  return str
    .normalize('NFD')
    .replace(COMBINING_DIACRITICS, '')
    .toLowerCase()
    .replace(/['’]/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(LEADING_ARTICLES, '')
    .replace(LEADING_ARTICLES, '') // handles "de la ..." style double article
}

export function isAnswerAccepted(input, accepted) {
  const normalizedInput = normalize(input)
  if (!normalizedInput) return false

  return accepted.some(variant => {
    const normalizedVariant = normalize(variant)
    if (!normalizedVariant) return false
    if (normalizedInput === normalizedVariant) return true
    if (normalizedVariant.length >= 5 && normalizedInput.includes(normalizedVariant)) return true
    if (normalizedInput.length >= 5 && normalizedVariant.includes(normalizedInput)) return true
    return false
  })
}
