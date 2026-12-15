import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const tokens = readFileSync(resolve(__dirname, '../../../tokens/src/tokens.css'), 'utf8')
const globals = readFileSync(resolve(__dirname, 'globals.css'), 'utf8')

describe('radius-3xl', () => {
  it('is 32px, one step above 2xl', () => {
    expect(tokens).toContain('--sys-radius-2xl: 1.5rem;\n  --sys-radius-3xl: 2rem;')
  })
  it('is available as the rounded-3xl utility', () => {
    expect(globals).toContain('--radius-3xl: var(--sys-radius-3xl);')
  })
})
