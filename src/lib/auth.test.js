import { describe, it, expect } from 'vitest'
import { verifyCredentials } from './auth'

describe('verifyCredentials', () => {
  it('returns true for the correct username and password', () => {
    expect(verifyCredentials('misa.bloomstudio', 'Bl00m@shariq')).toBe(true)
  })

  it('returns false for a wrong password', () => {
    expect(verifyCredentials('misa.bloomstudio', 'wrongpass')).toBe(false)
  })

  it('returns false for a wrong username', () => {
    expect(verifyCredentials('someone-else', 'Bl00m@shariq')).toBe(false)
  })
})
