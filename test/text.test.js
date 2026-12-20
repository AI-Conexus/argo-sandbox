import { test } from 'node:test'
import assert from 'node:assert/strict'
import { slugify, wordCount } from '../src/text.js'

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
