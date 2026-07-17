export function isEnglishPath(pathname: string): boolean {
  return pathname === '/en' || pathname.startsWith('/en/')
}

export function toggleLangHref(pathname: string): string {
  if (isEnglishPath(pathname)) {
    if (pathname === '/en' || pathname === '/en/') return '/'
    if (pathname.startsWith('/en/blog')) return '/blog'
    if (pathname.startsWith('/en/resume')) return '/resume'
    return '/'
  }
  if (pathname.startsWith('/blog')) return '/en/blog'
  if (pathname.startsWith('/resume')) return '/en/resume'
  return '/en'
}
