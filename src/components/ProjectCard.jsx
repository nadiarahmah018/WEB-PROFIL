export default function ProjectCard({ project }) {
  const { title, role, summary, stack, image, link, demo } = project

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition duration-300 hover:-translate-y-1.5 hover:border-accent-text/45 hover:shadow-xl">
      <div className="relative aspect-video overflow-hidden bg-surface-2">
        <img
          src={image}
          alt={`Pratinjau proyek ${title}`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-(--overlay)" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">{role}</p>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-sm leading-relaxed text-muted">{summary}</p>
        <ul className="flex flex-wrap gap-2">
          {stack.map((item) => (
            <li key={item} className="pill text-xs">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost text-xs"
              aria-label={`Lihat repo ${title}`}
            >
              Lihat repo ↗
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary text-xs"
              aria-label={`Lihat demo ${title}`}
            >
              Demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
