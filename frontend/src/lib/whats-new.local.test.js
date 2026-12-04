import { describe, expect, it, vi } from 'vitest'

vi.mock('./local.js', () => ({ LOCAL: true }))
vi.mock('./i18n.js', () => ({ t: text => text }))

import { latestNoted, notesFor } from './whats-new.js'

describe('LOCAL release notes', () => {
  it('keeps the available changes and omits unavailable native watch features', () => {
    const startup = notesFor('1.4.6')
    const settings = notesFor(latestNoted('1.4.6'))
    expect(settings).toEqual(startup)
    expect(startup.map(row => row.icon)).toEqual(['snowflake', 'dumbbell', 'pencil', 'flame'])
    expect(startup.some(row => /watch/i.test(row.text))).toBe(false)
  })
})
