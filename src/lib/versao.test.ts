import { describe, expect, it } from 'vitest'

describe('versão do app', () => {
  it('vem do package.json no formato X.Y.Z', () => {
    expect(__APP_VERSION__).toMatch(/^\d+\.\d+\.\d+$/)
  })
})
