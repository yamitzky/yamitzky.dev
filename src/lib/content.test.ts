import { describe, expect, it } from 'vitest'
import { parsePost, sortByPublishedDesc } from './content'

const sample = `---
title: Test Title
description: A test post
slug: test-title
publishedAt: '2025-01-15'
translatedAt: '2026-07-17'
originalUrl: https://zenn.dev/yamitzky/articles/abc
originalSource: Zenn
---

# Heading

Body text.
`

describe('parsePost', () => {
  it('parses frontmatter and body', () => {
    const post = parsePost(sample)
    expect(post.title).toBe('Test Title')
    expect(post.slug).toBe('test-title')
    expect(post.publishedAt).toBe('2025-01-15')
    expect(post.originalSource).toBe('Zenn')
    expect(post.content).toContain('# Heading')
    expect(post.content).not.toContain('title: Test Title')
  })
})

describe('sortByPublishedDesc', () => {
  it('orders newest first', () => {
    const a = parsePost(sample)
    const b = { ...a, slug: 'older', publishedAt: '2024-01-01' }
    const c = { ...a, slug: 'newer', publishedAt: '2026-01-01' }
    const sorted = sortByPublishedDesc([a, b, c])
    expect(sorted.map((p) => p.slug)).toEqual(['newer', 'test-title', 'older'])
  })
})
