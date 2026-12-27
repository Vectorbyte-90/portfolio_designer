import { useState } from 'react'
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react'
import { PROJECT_CATEGORIES, Project, ProjectCategory } from '../types/portfolio'
import { FilterValue } from './Header'

type ViewMode = 'grid' | 'index'

interface PortfolioCatalogueProps {
  projects: Project[]
  activeCategory: FilterValue
  onSelectCategory: (category: FilterValue) => void
  onOpenProject: (project: Project) => void
}

const FILTERS: FilterValue[] = ['All', ...PROJECT_CATEGORIES]

export function PortfolioCatalogue({
  projects,
  activeCategory,
  onSelectCategory,
  onOpenProject,
}: PortfolioCatalogueProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null)
  const [pointerPos, setPointerPos] = useState({ x: 0, y: 0 })

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  const handleRowMouseMove = (event: React.MouseEvent) => {
    setPointerPos({ x: event.clientX, y: event.clientY })
  }

  return (
    <section id="work" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Catalogue Controls Bar */}
        <div
          className="mb-10 flex flex-col justify-between gap-5 border-b pb-5 sm:mb-14 sm:flex-row sm:items-end"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div>
            <p
              className="text-[11px] font-semibold tracking-[0.16em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Catalogue Archive
            </p>
            <div className="mt-1.5 flex items-baseline gap-3">
              <h2
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {activeCategory === 'All' ? 'Selected Works' : activeCategory}
              </h2>
              <span
                className="text-xs font-medium tabular-nums"
                style={{ color: 'var(--text-muted)' }}
              >
                ({String(filteredProjects.length).padStart(2, '0')})
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
            {/* Inline category filter pills for quick mobile/tablet access */}
            <div className="flex flex-wrap items-center gap-1.5 lg:hidden">
              {FILTERS.map((cat) => {
                const active = activeCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="cursor-pointer rounded-full border px-3 py-1 text-[11px] font-medium transition-colors"
                    style={{
                      borderColor: active ? 'var(--border-strong)' : 'var(--border-hairline)',
                      backgroundColor: active ? 'var(--surface-inverse)' : 'transparent',
                      color: active ? 'var(--text-inverse)' : 'var(--text-secondary)',
                    }}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            {/* Grid vs. Index View Toggle */}
            <div
              className="inline-flex rounded-md border p-0.5"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
              }}
              role="group"
              aria-label="Catalogue view mode"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: viewMode === 'grid' ? 'var(--surface-inverse)' : 'transparent',
                  color: viewMode === 'grid' ? 'var(--text-inverse)' : 'var(--text-secondary)',
                }}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: viewMode === 'index' ? 'var(--surface-inverse)' : 'transparent',
                  color: viewMode === 'index' ? 'var(--text-inverse)' : 'var(--text-secondary)',
                }}
              >
                <List className="h-3.5 w-3.5" />
                <span>Index</span>
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div
            className="rounded-xl border py-20 text-center"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              No published projects in {activeCategory} yet.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="mt-4 cursor-pointer border-b pb-0.5 text-xs font-semibold tracking-wider uppercase"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              Show All Projects
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* Visual Editorial Masonry / Asymmetric Swiss Grid View */
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
            {filteredProjects.map((project, idx) => {
              const hasLeadFeatured =
                activeCategory === 'All' &&
                filteredProjects.length > 0 &&
                filteredProjects[0].featured
              const isLeadFeatured = hasLeadFeatured && idx === 0
              const pairIndex = hasLeadFeatured ? idx - 1 : idx

              // Every non-lead pair sums to exactly 12 columns (7+5 or 6+6) — zero orphaned gaps
              const spanClass = isLeadFeatured
                ? 'md:col-span-12'
                : pairIndex % 4 === 0
                  ? 'md:col-span-7'
                  : pairIndex % 4 === 1
                    ? 'md:col-span-5'
                    : 'md:col-span-6'

              const aspectClass = isLeadFeatured
                ? 'aspect-[16/9] max-h-[640px]'
                : pairIndex % 4 === 1
                  ? 'aspect-[4/4.1]'
                  : 'aspect-[4/3]'

              return (
                <article
                  key={project.id}
                  onClick={() => onOpenProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onOpenProject(project)
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`${spanClass} group cursor-pointer focus:outline-none`}
                >
                  {/* Visual Frame */}
                  <div
                    className={`${aspectClass} relative w-full overflow-hidden border`}
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-subtle)',
                    }}
                  >
                    {project.thumbnail ? (
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-widest text-[var(--text-muted)]">
                        No Preview Image
                      </div>
                    )}

                    {/* Subtle Featured Tag */}
                    {project.featured && (
                      <span
                        className="absolute top-4 left-4 rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase"
                        style={{
                          backgroundColor: 'rgba(20, 20, 20, 0.82)',
                          color: '#F7F7F5',
                        }}
                      >
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Crisp Swiss Metadata Row */}
                  <div
                    className="mt-4 flex items-start justify-between gap-4 border-t pt-3.5"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="text-[11px] font-medium tabular-nums"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3
                          className="truncate text-base font-semibold tracking-tight transition-opacity group-hover:opacity-75 sm:text-lg"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {project.title}
                        </h3>
                      </div>
                      <p
                        className="mt-1 line-clamp-2 max-w-xl text-xs leading-relaxed sm:text-sm"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {project.description}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1 text-right">
                      <span
                        className="inline-flex items-center gap-1 text-xs font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <span>{project.category}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                      </span>
                      <span
                        className="text-[11px] tabular-nums"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {project.year}
                      </span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          /* Compact Swiss Index / Row List View with Hover Image Preview */
          <div
            className="relative border-t"
            style={{ borderColor: 'var(--border-hairline)' }}
            onMouseLeave={() => setHoveredProject(null)}
          >
            {/* Table Header */}
            <div
              className="hidden grid-cols-12 gap-4 border-b py-3 text-[10px] font-semibold tracking-[0.14em] uppercase md:grid"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-muted)',
              }}
            >
              <div className="col-span-1">No.</div>
              <div className="col-span-4">Project</div>
              <div className="col-span-2">Client</div>
              <div className="col-span-2">Category</div>
              <div className="col-span-2">Deliverables</div>
              <div className="col-span-1 text-right">Year</div>
            </div>

            {filteredProjects.map((project, idx) => (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => onOpenProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onOpenProject(project)
                  }
                }}
                onMouseEnter={(e) => {
                  setHoveredProject(project)
                  setPointerPos({ x: e.clientX, y: e.clientY })
                }}
                onMouseMove={handleRowMouseMove}
                className="group grid cursor-pointer grid-cols-12 items-center gap-3 border-b py-5 transition-colors duration-150 hover:bg-[var(--bg-subtle)]/70 sm:px-2"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div
                  className="col-span-2 text-xs font-medium tabular-nums md:col-span-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </div>

                <div className="col-span-8 flex items-center gap-2.5 md:col-span-4">
                  <span
                    className="text-sm font-semibold tracking-tight sm:text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.title}
                  </span>
                  {project.featured && (
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent-violet)' }}
                      title="Featured"
                    />
                  )}
                </div>

                <div
                  className="hidden truncate text-xs md:col-span-2 md:block"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.client}
                </div>

                <div className="hidden md:col-span-2 md:block">
                  <CategoryPill category={project.category} />
                </div>

                <div
                  className="hidden truncate text-xs md:col-span-2 md:block"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {project.deliverables.slice(0, 2).join(', ')}
                </div>

                <div
                  className="col-span-2 flex items-center justify-end gap-2 text-xs font-medium tabular-nums md:col-span-1"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>{project.year}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-35 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </div>
              </div>
            ))}

            {/* Floating Hover Image Preview (Desktop) */}
            {hoveredProject && hoveredProject.thumbnail && (
              <div
                aria-hidden="true"
                className="pointer-events-none fixed z-50 hidden overflow-hidden border shadow-2xl transition-opacity duration-150 lg:block"
                style={{
                  left: Math.min(pointerPos.x + 28, window.innerWidth - 340),
                  top: Math.max(84, Math.min(pointerPos.y - 110, window.innerHeight - 250)),
                  width: 300,
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    key={hoveredProject.id}
                    src={hoveredProject.thumbnail}
                    alt={hoveredProject.title}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div
                  className="flex items-center justify-between px-3 py-2 text-[11px]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span className="truncate font-medium">{hoveredProject.title}</span>
                  <span className="ml-2 shrink-0 text-[var(--text-muted)]">
                    {hoveredProject.category}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

function CategoryPill({ category }: { category: ProjectCategory }) {
  return (
    <span
      className="inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
      style={{
        borderColor: 'var(--border-hairline)',
        color: 'var(--text-secondary)',
      }}
    >
      {category}
    </span>
  )
}
