import { useMemo, useState } from 'react'
import { AboutSection } from '../components/AboutSection'
import { CaseStudyModal } from '../components/CaseStudyModal'
import { ClosingCta } from '../components/ClosingCta'
import { ContactFooter } from '../components/ContactFooter'
import { FilterValue, Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { PortfolioCatalogue } from '../components/PortfolioCatalogue'
import { usePortfolio } from '../hooks/usePortfolio'
import { useTheme } from '../hooks/useTheme'
import { PROJECT_CATEGORIES, Project } from '../types/portfolio'

export function HomePage() {
  const { settings, projects } = usePortfolio()
  const { theme, toggleTheme } = useTheme()
  const [activeCategory, setActiveCategory] = useState<FilterValue>('All')
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  const publishedProjects = useMemo(
    () =>
      [...projects]
        .filter((project) => project.published)
        .sort((a, b) => a.order - b.order),
    [projects]
  )

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterValue, number> = {
      All: publishedProjects.length,
      Branding: 0,
      Editorial: 0,
      Packaging: 0,
      Digital: 0,
    }
    for (const cat of PROJECT_CATEGORIES) {
      counts[cat] = publishedProjects.filter((p) => p.category === cat).length
    }
    return counts
  }, [publishedProjects])

  const selectedProject: Project | null = useMemo(
    () => publishedProjects.find((p) => p.id === selectedProjectId) ?? null,
    [publishedProjects, selectedProjectId]
  )

  return (
    <div className="min-h-screen">
      <Header
        designerName={settings.designerName}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        categoryCounts={categoryCounts}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero settings={settings} totalPublished={publishedProjects.length} />

        <PortfolioCatalogue
          projects={publishedProjects}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onOpenProject={(project) => setSelectedProjectId(project.id)}
        />

        <AboutSection settings={settings} />

        <ClosingCta settings={settings} />
      </main>

      <ContactFooter settings={settings} />

      <CaseStudyModal
        project={selectedProject}
        allProjects={publishedProjects}
        onClose={() => setSelectedProjectId(null)}
        onSelectProject={(project) => setSelectedProjectId(project.id)}
      />
    </div>
  )
}
