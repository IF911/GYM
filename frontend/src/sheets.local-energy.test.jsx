// @vitest-environment happy-dom
// The upstream 1.4.6 detail adds a native Health estimate. LOCAL must keep its
// explicit weight/intensity card and never show a second estimate using 75 kg.
import React, { act } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createRoot } from 'react-dom/client'

vi.mock('./lib/local.js', async original => ({ ...await original(), LOCAL: true }))

import { DEF, useStore } from './store/useStore.js'
import { useUI } from './store/useUI.js'
import { workoutDetailSheet } from './sheets.jsx'

let host, root
const workout = {
  id: 'local-energy-regression', name: 'Local workout', d: '2026-11-20',
  start: Date.UTC(2026, 10, 20, 12), end: Date.UTC(2026, 10, 20, 13),
  entries: [{ id: '0043', target: { mode: 'reps' }, sets: [{ w: 60, r: 8, done: true }] }],
  prs: [], routineIds: [],
}
const render = () => {
  act(() => workoutDetailSheet(workout))
  const sheet = useUI.getState().sheets.at(-1)
  act(() => root.render(sheet.render(() => useUI.getState().closeSheet(sheet.id))))
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  useUI.setState({ sheets: [], toast: vi.fn() })
  useStore.setState({ S: {
    ...structuredClone(DEF), lang: 'en', langAuto: false, unit: 'kg',
    workouts: [structuredClone(workout)], bodyweight: [], localEnergy: {}, localHealth: {},
  }, user: null })
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(() => { act(() => root.unmount()); host.remove() })

describe('LOCAL workout detail energy after the upstream upgrade', () => {
  it('asks for body weight instead of showing the upstream fallback estimate', () => {
    render()
    expect(host.querySelectorAll('.energy-card')).toHaveLength(1)
    expect(host.querySelector('.energy-card').textContent).toContain('Enter your body weight')
    expect(host.textContent).not.toContain('≈')
  })

  it('shows only our saved estimate and preserves the diary and Health marker', () => {
    const localHealth = { exports: { 'local-energy-regression': { status: 'pending', id: 'kept-marker' } } }
    useStore.setState(s => ({ S: { ...s.S, localEnergy: { weightKg: 80 }, localHealth } }))
    const before = structuredClone(useStore.getState().S)
    render()
    expect(host.querySelector('.energy-value').textContent).toContain('210')
    expect(host.textContent.match(/≈/g)).toHaveLength(1)
    expect(useStore.getState().S.workouts).toEqual(before.workouts)
    expect(useStore.getState().S.localEnergy).toEqual(before.localEnergy)
    expect(useStore.getState().S.localHealth).toEqual(before.localHealth)
  })
})
