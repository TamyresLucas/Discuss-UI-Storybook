import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const tokens = readFileSync(resolve(__dirname, '../../../tokens/src/tokens.css'), 'utf8')
const globals = readFileSync(resolve(__dirname, 'globals.css'), 'utf8')

describe('heading-display', () => {
  it('is the display font, semibold, 80px on an 88px line', () => {
    expect(tokens).toContain('--sys-text-heading-display-font-family: var(--sys-font-family-display);')
    expect(tokens).toContain('--sys-text-heading-display-font-weight: var(--sys-font-weight-semibold);')
    expect(tokens).toContain('--sys-text-heading-display-font-size: 5rem;')
    expect(tokens).toContain('--sys-text-heading-display-line-height: 5.5rem;')
  })
  it('is available as the text-heading-display utility', () => {
    expect(globals).toMatch(/@utility text-heading-display \{[^}]*font-size: var\(--sys-text-heading-display-font-size\);/)
  })
})
