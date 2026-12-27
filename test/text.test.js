import { test } from 'node:test'
import assert from 'node:assert/strict'
import { slugify, wordCount, truncate, titleCase } from '../src/text.js'

test('titleCase maiusculiza a primeira letra de cada palavra', () => {
  assert.equal(titleCase('olá mundo bonito'), 'Olá Mundo Bonito')
})

test('titleCase preserva e maiusculiza acentos', () => {
  assert.equal(titleCase('ação é útil'), 'Ação É Útil')
  assert.equal(titleCase('çedilha ãpice õnibus ünico'), 'Çedilha Ãpice Õnibus Ünico')
  assert.equal(titleCase('ÁGUA'), 'ÁGUA')
})

test('titleCase não altera o resto da palavra (não minusculiza)', () => {
  assert.equal(titleCase('aGUA iPhone'), 'AGUA IPhone')
})

test('titleCase preserva espaços, tabs e bordas exatamente', () => {
  assert.equal(titleCase('  um   dois\ttrês\n quatro  '), '  Um   Dois\tTrês\n Quatro  ')
  assert.equal(titleCase('   '), '   ')
})

test('titleCase de string vazia é vazio', () => {
  assert.equal(titleCase(''), '')
})

test('titleCase: hífen e apóstrofo não iniciam palavra nova', () => {
  assert.equal(titleCase('guarda-chuva d\'água'), 'Guarda-chuva D\'água')
})

test('titleCase mantém caractere inicial que não é letra', () => {
  assert.equal(titleCase('1a "citação"'), '1a "citação"')
})

test('titleCase maiusculiza letra fora do BMP (par substituto)', () => {
  assert.equal(titleCase('𐐨abc'), '𐐀abc')
})

test('titleCase rejeita input que não é string com TypeError', () => {
  for (const input of [42, null, undefined, {}, ['a'], new String('a')]) {
    assert.throws(() => titleCase(input), TypeError)
  }
})

test('slugify remove acentos e junta com hífen', () => {
  assert.equal(slugify('Olá, Mundo Bonito!'), 'ola-mundo-bonito')
})

test('slugify de texto vazio é vazio', () => {
  assert.equal(slugify('  '), '')
})

test('wordCount conta palavras separadas por espaço', () => {
  assert.equal(wordCount('  um dois   três '), 3)
})

test('wordCount de texto vazio é zero', () => {
  assert.equal(wordCount(''), 0)
})

test('truncate devolve o texto quando cabe', () => {
  assert.equal(truncate('abc', 10), 'abc')
  assert.equal(truncate('abcd', 4), 'abcd')
  assert.equal(truncate('', 5), '')
})

test('truncate corta e termina com reticências sem passar de max', () => {
  const r = truncate('abcdef', 4)
  assert.equal(r, 'abc…')
  assert.equal(r.length, 4)
})

test('truncate nas bordas de max', () => {
  assert.equal(truncate('abc', 1), '…')
  assert.equal(truncate('abc', 0), '')
  assert.equal(truncate('', 0), '')
})

test('truncate nunca passa de max', () => {
  const inputs = ['', 'a', 'abc', 'abcdefghij', 'um dois três quatro cinco']
  for (const input of inputs) {
    for (let max = 0; max <= 10; max++) {
      assert.ok(truncate(input, max).length <= max)
    }
  }
})

test('truncate rejeita max inválido com RangeError', () => {
  for (const max of [-1, 1.5, NaN, '3']) {
    assert.throws(() => truncate('abc', max), RangeError)
  }
})

test('truncate rejeita input que não é string com TypeError', () => {
  for (const input of [42, null, undefined]) {
    assert.throws(() => truncate(input, 3), TypeError)
  }
})
