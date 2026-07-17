import { describe, expect, it } from 'vitest'
import { isEnglishPath, toggleLangHref } from './lang'

describe('isEnglishPath', () => {
  it('is true for /en and its descendants', () => {
    expect(isEnglishPath('/en')).toBe(true)
    expect(isEnglishPath('/en/')).toBe(true)
    expect(isEnglishPath('/en/blog')).toBe(true)
    expect(isEnglishPath('/en/blog/foo')).toBe(true)
    expect(isEnglishPath('/en/resume')).toBe(true)
  })
  it('is false for Japanese and lookalike paths', () => {
    expect(isEnglishPath('/')).toBe(false)
    expect(isEnglishPath('/blog')).toBe(false)
    expect(isEnglishPath('/resume')).toBe(false)
    expect(isEnglishPath('/english')).toBe(false)
    expect(isEnglishPath('/enclosure')).toBe(false)
  })
})

describe('toggleLangHref', () => {
  it('maps English paths back to Japanese', () => {
    expect(toggleLangHref('/en')).toBe('/')
    expect(toggleLangHref('/en/')).toBe('/')
    expect(toggleLangHref('/en/blog')).toBe('/blog')
    expect(toggleLangHref('/en/blog/some-slug')).toBe('/blog')
    expect(toggleLangHref('/en/resume')).toBe('/resume')
  })
  it('maps Japanese paths to English', () => {
    expect(toggleLangHref('/')).toBe('/en')
    expect(toggleLangHref('/blog')).toBe('/en/blog')
    expect(toggleLangHref('/resume')).toBe('/en/resume')
    expect(toggleLangHref('/unknown')).toBe('/en')
  })
})
