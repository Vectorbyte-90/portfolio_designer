import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { Project } from '../types/portfolio'

interface CaseStudyModalProps {
  project: Project | null
  allProjects: Project[]
  onClose: () => void
  onSelectProject: (project: Project) => void
}

export function CaseStudyModal({
  project,
  allProjects,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  const currentIndex = allProjects.findIndex((item) => item.id === project.id)
  const prevProject =
    allProjects.length > 1
      ? allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]
      : null
  const nextProject =
    allProjects.length > 1
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null

  const galleryImages =
    project.gallery.length > 0
      ? project.gallery
      : project.thumbnail
        ? [{ id: 'thumb-fallback', url: project.thumbnail, caption: project.title }]
        : []

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${project.title}`}
    >
      {/* Sticky Drawer Header */}
      <div
        className="sticky top-0 z-20 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 90%, transparent)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium tracking-[0.1em] uppercase transition-opacity hover:opacity-70"
            style={{ color: 'var(--text-primary)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Catalogue</span>
          </button>

          <div
            className="hidden items-center gap-2 text-xs sm:flex"
            style={{ color: 'var(--text-muted)' }}
          >
            <span className="tabular-nums">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(allProjects.length).padStart(2, '0')}
            </span>
            <span>—</span>
            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
              {project.title}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-opacity hover:opacity-70"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Case Study Content */}
      <article className="mx-auto max-w-[1400px] px-5 pt-12 pb-24 sm:px-8 sm:pt-16 lg:px-12">
        {/* Title & Summary */}
        <header className="max-w-4xl">
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs">
            <span
              className="rounded-full border px-3 py-1 font-medium"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              {project.category}
            </span>
            <span className="tabular-nums" style={{ color: 'var(--text-muted)' }}>
              {project.year}
            </span>
            {project.featured && (
              <span
                className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-white"
                style={{ backgroundColor: 'var(--accent-violet)' }}
              >
                Featured
              </span>
            )}
          </div>

          <h1
            className="text-3xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {project.title}
          </h1>

          {project.description && (
            <p
              className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              {project.description}
            </p>
          )}
        </header>

        {/* Swiss Metadata Grid */}
        <section
          className="mt-12 grid grid-cols-2 gap-6 border-y py-8 sm:grid-cols-4"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div>
            <p
              className="text-[10px] font-semibold tracking-[0.14em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Client
            </p>
            <p className="mt-2 text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              {project.client}
            </p>
          </div>
          <div>
            <p
              className="text-[10px] font-semibold tracking-[0.14em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Year
            </p>
            <p
              className="mt-2 text-sm font-medium tabular-nums"
              style={{ color: 'var(--text-primary)' }}
            >
              {project.year}
            </p>
          </div>
          <div>
            <p
              className="text-[10px] font-semibold tracking-[0.14em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Role
            </p>
            <p className="mt-2 text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              {project.role}
            </p>
          </div>
          <div>
            <p
              className="text-[10px] font-semibold tracking-[0.14em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Deliverables
            </p>
            <ul className="mt-2 space-y-1 text-sm" style={{ color: 'var(--text-primary)' }}>
              {project.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Full-Bleed Lead Visual */}
        {project.thumbnail && (
          <figure className="mt-12 sm:mt-16">
            <div
              className="overflow-hidden border"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-subtle)',
              }}
            >
              <img
                src={project.thumbnail}
                alt={project.title}
                className="max-h-[780px] w-full object-cover"
              />
            </div>
          </figure>
        )}

        {/* Problem / Solution Editorial Narrative */}
        {(project.problem || project.solution) && (
          <section className="mt-16 grid grid-cols-1 gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p
                className="text-[11px] font-semibold tracking-[0.16em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Editorial Brief
              </p>
              <h2
                className="mt-2 text-2xl font-semibold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                Problem &amp; Solution
              </h2>
              {project.tools.length > 0 && (
                <div className="mt-6">
                  <p
                    className="mb-2.5 text-[10px] font-semibold tracking-[0.14em] uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Used Tools
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border px-2.5 py-1 text-xs font-medium"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
              <div
                className="border-t pt-5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <p
                  className="text-[10px] font-semibold tracking-[0.14em] uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  01 / The Challenge
                </p>
                <p
                  className="mt-3 text-sm leading-7 sm:text-[15px]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.problem}
                </p>
              </div>
              <div
                className="border-t pt-5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <p
                  className="text-[10px] font-semibold tracking-[0.14em] uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  02 / The Solution
                </p>
                <p
                  className="mt-3 text-sm leading-7 sm:text-[15px]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.solution}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Full-bleed Multi-Image Gallery */}
        {galleryImages.length > 0 && (
          <section className="mt-16 space-y-12 lg:mt-24 lg:space-y-16">
            {galleryImages
              .filter((img, index) => !(index === 0 && img.url === project.thumbnail && galleryImages.length > 1))
              .map((img, idx) => (
                <figure key={img.id}>
                  <div
                    className="overflow-hidden border"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-subtle)',
                    }}
                  >
                    <img
                      src={img.url}
                      alt={img.caption || `${project.title} — plate ${idx + 1}`}
                      loading="lazy"
                      className="max-h-[760px] w-full object-cover"
                    />
                  </div>
                  {img.caption && (
                    <figcaption
                      className="mt-3 flex items-center justify-between text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <span>{img.caption}</span>
                      <span className="tabular-nums">Plate {String(idx + 1).padStart(2, '0')}</span>
                    </figcaption>
                  )}
                </figure>
              ))}
          </section>
        )}

        {/* Next / Previous Project Navigation */}
        {(prevProject || nextProject) && (
          <nav
            aria-label="Adjacent projects"
            className="mt-20 grid grid-cols-1 border-t sm:grid-cols-2"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            {prevProject && (
              <button
                type="button"
                onClick={() => {
                  onSelectProject(prevProject)
                  const modal = document.querySelector('[role="dialog"]')
                  if (modal) modal.scrollTop = 0
                }}
                className="group flex cursor-pointer flex-col items-start border-b py-8 pr-6 text-left transition-colors hover:bg-[var(--bg-subtle)]/60 sm:border-r sm:border-b-0 sm:px-6"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <span
                  className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  <span>Previous Project</span>
                </span>
                <span
                  className="mt-2.5 text-lg font-semibold tracking-tight sm:text-xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {prevProject.title}
                </span>
                <span className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {prevProject.category} · {prevProject.year}
                </span>
              </button>
            )}

            {nextProject && (
              <button
                type="button"
                onClick={() => {
                  onSelectProject(nextProject)
                  const modal = document.querySelector('[role="dialog"]')
                  if (modal) modal.scrollTop = 0
                }}
                className="group flex cursor-pointer flex-col items-end py-8 pl-6 text-right transition-colors hover:bg-[var(--bg-subtle)]/60 sm:px-6"
              >
                <span
                  className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span>Next Project</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
                <span
                  className="mt-2.5 text-lg font-semibold tracking-tight sm:text-xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {nextProject.title}
                </span>
                <span className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {nextProject.category} · {nextProject.year}
                </span>
              </button>
            )}
          </nav>
        )}
      </article>
    </div>
  )
}
