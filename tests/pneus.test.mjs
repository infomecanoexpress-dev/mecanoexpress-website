import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lireGrandeur } from '../lib/pneus.mjs'

test('225/65R17 : largeur, flanc, construction, jante et diamètre total', () => {
  const g = lireGrandeur('225/65R17')
  assert.equal(g.code, '225/65R17')
  assert.deepEqual(g.lignes, [
    ['Largeur du pneu', '225 mm'],
    ['Hauteur du flanc', '65 % (146 mm)'],
    ['Construction', 'Radiale'],
    ['Diamètre de la jante', '17 po'],
    ['Diamètre total', '724 mm (28.5 po)'],
  ])
})

test('espaces, minuscules et préfixes P ou LT sont acceptés', () => {
  assert.equal(lireGrandeur(' p225/65 r17 ').code, '225/65R17')
  assert.equal(lireGrandeur('LT245/75R16').code, '245/75R16')
  assert.equal(lireGrandeur('205/55D16').lignes[2][1], 'Diagonale')
  assert.equal(lireGrandeur('205/55B16').lignes[2][1], 'Ceinturée')
})

test('une grandeur illisible ne donne rien', () => {
  for (const texte of ['', '225/65-17', '2256/5R17', '225/65R', 'abc', null, undefined]) {
    assert.equal(lireGrandeur(texte), null, String(texte))
  }
})
