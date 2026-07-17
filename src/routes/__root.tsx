/// <reference types="vite/client" />
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useLocation,
} from '@tanstack/react-router'

import { isEnglishPath, toggleLangHref } from '@/lib/lang'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Yamitzky / 小笠原みつき' },
      {
        name: 'description',
        content:
          'サーバーレスとPythonとReactとBigQueryと猫とKPOPをこよなく愛するCTO',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.ico' },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  const { pathname } = useLocation()
  const en = isEnglishPath(pathname)
  const toggle = toggleLangHref(pathname)

  return (
    <html lang={en ? 'en' : 'ja'}>
      <head>
        <HeadContent />
      </head>
      <body>
        {/* Subtle gradient background */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-0 -right-40 w-96 h-96 bg-[var(--accent)] opacity-[0.03] blur-[100px] rounded-full" />
          <div className="absolute bottom-0 -left-40 w-96 h-96 bg-[var(--accent)] opacity-[0.02] blur-[100px] rounded-full" />
        </div>

        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50">
          <div className="mx-4 mt-4">
            <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between glass-card overflow-x-auto">
              <a
                href={en ? '/en' : '/'}
                className="font-semibold tracking-tight hover:text-[var(--accent)] transition-colors shrink-0"
              >
                yamitzky.dev
              </a>
              <div className="flex items-center gap-1 shrink-0">
                {!en && (
                  <a
                    href="/#presentation"
                    className="px-2 sm:px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-lg hover:bg-[var(--bg-elevated)] whitespace-nowrap"
                  >
                    Presentations
                  </a>
                )}
                <a
                  href={en ? '/en#selected-work' : '/#oss'}
                  className="px-2 sm:px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-lg hover:bg-[var(--bg-elevated)] whitespace-nowrap"
                >
                  Works
                </a>
                <a
                  href={en ? '/en/blog' : '/blog'}
                  className="px-2 sm:px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-lg hover:bg-[var(--bg-elevated)] whitespace-nowrap"
                >
                  Blog
                </a>
                <a
                  href={en ? '/en/resume' : '/resume'}
                  className="px-2 sm:px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-lg hover:bg-[var(--bg-elevated)] whitespace-nowrap"
                >
                  Resume
                </a>
                <a
                  href={toggle}
                  className="ml-1 px-2 sm:px-3 py-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors rounded-lg hover:bg-[var(--bg-elevated)] whitespace-nowrap"
                >
                  {en ? 'JA' : 'EN'}
                </a>
              </div>
            </nav>
          </div>
        </header>

        <Outlet />

        {/* Footer */}
        <footer className="mt-32 pb-8">
          <div className="max-w-6xl mx-auto px-6">
            <div className="divider mb-8" />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-sm text-[var(--text-muted)]">
                © {new Date().getFullYear()} yamitzky
              </p>
              <div className="flex gap-6 text-sm">
                <a
                  href="https://github.com/yamitzky"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-muted)] link-hover"
                >
                  GitHub
                </a>
                <a
                  href="https://twitter.com/yamitzky"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-muted)] link-hover"
                >
                  X
                </a>
              </div>
            </div>
          </div>
        </footer>

        <Scripts />
      </body>
    </html>
  )
}
