import { handleButtonClick } from '../main.js'
import { describe, it, beforeEach, afterEach, expect, vi } from 'vitest'

describe('handleButtonClick', () => {
  let button
  const buttonId = 'test-btn'
  const message = 'Hello from vitest!'

  beforeEach(() => {
    document.body.innerHTML = `<button id="${buttonId}">Click me</button>`
    button = document.getElementById(buttonId)

    vi.spyOn(console, 'log').mockImplementation(() => {})
  })

  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('повинен вивести повідомлення при кліку на кнопку', () => {
    handleButtonClick(buttonId, message)

    button.click()

    expect(console.log).toHaveBeenCalledWith(message)
    expect(console.log).toHaveBeenCalledTimes(1)
  })

  it('не повинен падати, якщо кнопки не існує', () => {
    document.body.innerHTML = ''
    expect(() => handleButtonClick('wrongId', message)).not.toThrow()
  })

  it('повинен кілька разів логати повідомлення при кількох кліках', () => {
    handleButtonClick(buttonId, message)

    button.click()
    button.click()

    expect(console.log).toHaveBeenCalledWith(message)
    expect(console.log).toHaveBeenCalledTimes(2)
  })
})

