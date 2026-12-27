export function slugify(input) {
  return input
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function wordCount(input) {
  const words = input.trim().split(/\s+/).filter(Boolean)
  return words.length
}

// Maiusculiza só o primeiro caractere de cada palavra (separada por whitespace)
// e mantém o resto e os espaços como vieram. Hífen e apóstrofo não separam
// palavras. Usa toUpperCase, que não depende de locale ('ß' vira 'SS').
export function titleCase(input) {
  if (typeof input !== 'string') {
    throw new TypeError('input deve ser string')
  }
  return input.replace(/(?<=^|\s)\S/gu, (c) => c.toUpperCase())
}

// Limita `input` a `max` unidades UTF-16 (String.length), terminando com '…'
// quando corta. Um par substituto (emoji) pode ser cortado ao meio e grafemas
// compostos não são tratados.
export function truncate(input, max) {
  if (typeof input !== 'string') {
    throw new TypeError('input deve ser string')
  }
  if (!Number.isInteger(max) || max < 0) {
    throw new RangeError('max deve ser inteiro maior ou igual a 0')
  }
  if (input.length <= max) return input
  if (max === 0) return ''
  return input.slice(0, max - 1) + '…'
}
