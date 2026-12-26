import { test } from 'node:test'
import assert from 'node:assert/strict'
import { slugify, wordCount, truncate } from '../src/text.js'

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
