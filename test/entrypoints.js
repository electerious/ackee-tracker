import * as tracker from 'ackee-tracker'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { test } from 'node:test'

const require = createRequire(import.meta.url)

test('import and require expose the same tracker API', () => {
  assert.deepEqual(Object.keys(tracker), ['attributes', 'create', 'detect'])
  assert.equal(require('ackee-tracker'), tracker)
})

test('the browser export resolves to the standalone bundle', () => {
  const bundle = new URL('../dist/ackee-tracker.min.js', import.meta.url)

  assert.equal(import.meta.resolve('ackee-tracker/browser'), bundle.href)
  assert.equal(import.meta.resolve('ackee-tracker/dist/ackee-tracker.min.js'), bundle.href)
})
