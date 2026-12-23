export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <header className="mb-8 max-w-2xl">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-text">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {children && <p className="mt-3 text-muted">{children}</p>}
    </header>
  )
}