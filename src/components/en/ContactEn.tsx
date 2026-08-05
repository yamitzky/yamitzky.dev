const links = [
  { label: 'GitHub', url: 'https://github.com/yamitzky' },
  { label: 'X', url: 'https://twitter.com/yamitzky' },
]

export function ContactEn() {
  return (
    <section id="contact" className="mb-8">
      <h2 className="text-2xl font-semibold tracking-tight mb-6">Contact</h2>
      <div className="flex flex-wrap gap-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="pill"
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  )
}
