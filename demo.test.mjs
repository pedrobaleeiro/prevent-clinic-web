import test from 'node:test'
import assert from 'node:assert/strict'
import {whatsappUrl, visibleSections, phoneUrl} from './links.mjs'
test('prioriza o número da unidade', () => {
  const url = whatsappUrl({whatsapp:'0000000000'}, {name:'Centro', whatsapp:'0000000001'})
  assert.equal(new URL(url).pathname, '/0000000001')
  assert.match(decodeURIComponent(url), /unidade Centro/)
  assert.equal(phoneUrl(''), null)
})
test('omite galeria vazia', () => {
  assert.deepEqual(visibleSections({sections:[{id:'estrutura', enabled:true}], gallery:[]}), [])
})
