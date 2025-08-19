import { trackMousePosition } from "../main.js";
import { describe, it, beforeEach, afterEach, expect, vi } from 'vitest'

describe('trackMousePosition', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
    vi.spyOn(console, 'log').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('повинен підписатись на подію mousemove', () => {
    const addEventListenerSpy = vi.spyOn(document, 'addEventListener')

    trackMousePosition()

    expect(addEventListenerSpy).toHaveBeenCalledWith(
      'mousemove',
      expect.any(Function)
    )
  })

  it('повинен вивести координати при русі миші', () => {
    trackMousePosition()

    const event = new MouseEvent('mousemove', {
      clientX: 50,
      clientY: 120,
    })

    document.dispatchEvent(event)

    expect(console.log).toHaveBeenCalledWith('Mouse X: 50, Mouse Y: 120')
  })

  it('повинен працювати кілька разів при різних координатах', () => {
    trackMousePosition()

    const event1 = new MouseEvent('mousemove', { clientX: 10, clientY: 20 })
    const event2 = new MouseEvent('mousemove', { clientX: 100, clientY: 200 })

    document.dispatchEvent(event1)
    document.dispatchEvent(event2)

    expect(console.log).toHaveBeenCalledWith('Mouse X: 10, Mouse Y: 20')
    expect(console.log).toHaveBeenCalledWith('Mouse X: 100, Mouse Y: 200')
    expect(console.log).toHaveBeenCalledTimes(6)
  })
})
