export default function ProjectCard({ project }) {
  const href = project.url || project.repo || project.demo 
  const isExternal = /^https?:\/\//.test(href)

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      draggable={false}
      className="group relative flex aspect-[3/4.35] w-full flex-col rounded-xl bg-[#e4d2d0] p-4.5 shadow-[0_18px_36px_-16px_rgba(74,14,20,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_48px_-16px_rgba(122,20,26,0.65)] dark:bg-[#491820] dark:shadow-[0_22px_44px_-18px_rgba(0,0,0,0.85)]"
    >
      {/* Shading 4 sisi bevel tanpa garis stroke */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full rounded-xl"
      >
        <polygon points="0,0 100,0 92,5.5 8,5.5" className="fill-white/40 dark:fill-[#eaa2a7]/22" />
        <polygon points="100,0 100,100 94.5,95.5 94.5,5.5" className="fill-[#7a141a]/15 dark:fill-black/30" />
        <polygon points="0,100 100,100 92,95.5 8,95.5" className="fill-[#4a0e14]/25 dark:fill-black/55" />
        <polygon points="0,0 0,100 8,95.5 8,5.5" className="fill-[#fff6f5]/25 dark:fill-[#eaa2a7]/10" />
      </svg>

      {/* Panel dalam ala light-box bioskop */}
      <div className="relative z-20 flex h-full w-full flex-col overflow-hidden rounded-sm bg-[#160609] p-2 shadow-[inset_0_0_0_1px_rgba(234,162,167,0.22),inset_0_8px_18px_rgba(0,0,0,0.85)]">
        {/* Header NOW SHOWING */}
        <div className="mb-1.5 flex items-center justify-between border-b border-[#eaa2a7]/15 pb-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#eaa2a7]/80 shadow-[0_0_6px_rgba(234,162,167,0.8)]" aria-hidden="true" />
          <span className="text-[9px] font-bold tracking-[0.28em] uppercase text-[#f3d6d9]">
            NOW SHOWING
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#eaa2a7]/80 shadow-[0_0_6px_rgba(234,162,167,0.8)]" aria-hidden="true" />
        </div>

        {/* Poster */}
        <div className="relative flex flex-1 flex-col justify-end overflow-hidden rounded-xs">
          {project.image ? (
            <img
              src={project.image}
              alt={`Poster proyek ${project.title}`}
              loading="lazy"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 15%, rgba(234,162,167,0.24), transparent 55%), linear-gradient(170deg, #7a141a 0%, #3b070d 58%, #120407 100%)',
              }}
            />
          )}

          {/* Refleksi kaca tipis */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-tr from-transparent via-white/4 to-white/12"
          />

          {/* Vignette bawah */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-[#0e0306]/95 via-[#0e0306]/40 to-transparent"
          />

          <div className="relative z-10 p-3 text-[#fff7f6]">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="rounded-sm bg-[#3b070d]/85 px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.16em] uppercase text-[#f6e7c8]">
                {project.category}
              </span>
              {project.year && (
                <span className="text-[10px] font-medium text-[#f6e7c8]/80">
                  {project.year}
                </span>
              )}
            </div>

            <h3 className="line-clamp-1 text-base font-extrabold tracking-tight">
              {project.title}
            </h3>

            {project.summary && (
              <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#f6e7c8]/85">
                {project.summary}
              </p>
            )}

            {Array.isArray(project.stack) && project.stack.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {project.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-sm bg-[#eaa2a7]/15 px-1.5 py-0.5 text-[9px] font-semibold text-[#f6e7c8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </a>
  )
}
