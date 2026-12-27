import { DEMO_PORTFOLIO_DATA } from '../data/demoData'
import { PortfolioData, Project, SiteSettings } from '../types/portfolio'
import { resolveAssetUrl } from '../utils/assetUrl'

const STORAGE_KEY = 'editorial_portfolio_store_v1'

type Listener = (data: PortfolioData) => void

export interface PortfolioStoreAdapter {
  getData: () => PortfolioData
  saveSettings: (settings: SiteSettings) => PortfolioData
  upsertProject: (project: Omit<Project, 'order'> & { order?: number }) => PortfolioData
  deleteProject: (id: string) => PortfolioData
  moveProject: (id: string, direction: 'up' | 'down') => PortfolioData
  toggleProjectFlag: (id: string, flag: 'featured' | 'published') => PortfolioData
  resetToDemo: () => PortfolioData
  exportJson: () => string
  importJson: (rawJson: string) => PortfolioData
  subscribe: (listener: Listener) => () => void
}

function cloneDemo(): PortfolioData {
  return JSON.parse(JSON.stringify(DEMO_PORTFOLIO_DATA)) as PortfolioData
}

function normalizeOrders(projects: Project[]): Project[] {
  return [...projects]
    .sort((a, b) => a.order - b.order)
    .map((project, index) => ({ ...project, order: index }))
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || `project-${Date.now()}`
}

function validateData(parsed: unknown): PortfolioData | null {
  if (!parsed || typeof parsed !== 'object') return null
  const candidate = parsed as Partial<PortfolioData>
  if (!candidate.settings || !Array.isArray(candidate.projects)) return null

  const fallback = cloneDemo()
  return {
    version: typeof candidate.version === 'number' ? candidate.version : 1,
    settings: {
      ...fallback.settings,
      ...candidate.settings,
      ctaWords:
        Array.isArray(candidate.settings.ctaWords) && candidate.settings.ctaWords.length === 3
          ? [
              String(candidate.settings.ctaWords[0]),
              String(candidate.settings.ctaWords[1]),
              String(candidate.settings.ctaWords[2]),
            ]
          : fallback.settings.ctaWords,
      services: Array.isArray(candidate.settings.services)
        ? candidate.settings.services.map(String)
        : fallback.settings.services,
      tools: Array.isArray(candidate.settings.tools)
        ? candidate.settings.tools.map(String)
        : fallback.settings.tools,
      socialLinks: Array.isArray(candidate.settings.socialLinks)
        ? candidate.settings.socialLinks
        : fallback.settings.socialLinks,
    },
    projects: normalizeOrders(
      candidate.projects.map((p, idx) => ({
        id: String(p.id || `proj-${Date.now()}-${idx}`),
        slug: String(p.slug || slugify(p.title || `project-${idx}`)),
        title: String(p.title || 'Untitled Project'),
        category: (['Branding', 'Editorial', 'Packaging', 'Digital'].includes(p.category)
          ? p.category
          : 'Branding') as Project['category'],
        year: String(p.year || new Date().getFullYear()),
        client: String(p.client || 'Independent'),
        role: String(p.role || 'Graphic Designer'),
        deliverables: Array.isArray(p.deliverables) ? p.deliverables.map(String) : [],
        tools: Array.isArray(p.tools) ? p.tools.map(String) : [],
        description: String(p.description || ''),
        problem: String(p.problem || ''),
        solution: String(p.solution || ''),
        thumbnail: resolveAssetUrl(String(p.thumbnail || '')),
        gallery: Array.isArray(p.gallery)
          ? p.gallery.map((img, imgIdx) => ({
              id: String(img.id || `gal-${Date.now()}-${idx}-${imgIdx}`),
              url: resolveAssetUrl(String(img.url || '')),
              caption: img.caption ? String(img.caption) : undefined,
            }))
          : [],
        featured: Boolean(p.featured),
        published: p.published !== false,
        order: typeof p.order === 'number' ? p.order : idx,
      }))
    ),
  }
}

class LocalStoragePortfolioStore implements PortfolioStoreAdapter {
  private listeners = new Set<Listener>()

  private read(): PortfolioData {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) {
        const demo = cloneDemo()
        this.write(demo, false)
        return demo
      }
      const parsed = validateData(JSON.parse(raw))
      if (!parsed) {
        const demo = cloneDemo()
        this.write(demo, false)
        return demo
      }
      return parsed
    } catch {
      return cloneDemo()
    }
  }

  private write(data: PortfolioData, notify = true): PortfolioData {
    const normalized: PortfolioData = {
      ...data,
      projects: normalizeOrders(data.projects),
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized))
    } catch (error) {
      throw new Error(
        error instanceof Error
          ? `Unable to save to browser storage (quota may be full): ${error.message}`
          : 'Unable to save to browser storage.'
      )
    }
    if (notify) {
      this.listeners.forEach((listener) => listener(normalized))
    }
    return normalized
  }

  getData(): PortfolioData {
    return this.read()
  }

  saveSettings(settings: SiteSettings): PortfolioData {
    const current = this.read()
    return this.write({ ...current, settings })
  }

  upsertProject(incoming: Omit<Project, 'order'> & { order?: number }): PortfolioData {
    const current = this.read()
    const normalizedIncoming = {
      ...incoming,
      thumbnail: resolveAssetUrl(incoming.thumbnail),
      gallery: incoming.gallery.map((img) => ({
        ...img,
        url: resolveAssetUrl(img.url),
      })),
    }
    const existingIndex = current.projects.findIndex((p) => p.id === normalizedIncoming.id)

    const projects = [...current.projects]
    if (existingIndex >= 0) {
      projects[existingIndex] = {
        ...normalizedIncoming,
        slug: normalizedIncoming.slug || slugify(normalizedIncoming.title),
        order:
          typeof normalizedIncoming.order === 'number'
            ? normalizedIncoming.order
            : current.projects[existingIndex].order,
      }
    } else {
      // Prepend newly added projects to the top (order 0) so they appear immediately on the grid
      const shifted = projects.map((p) => ({ ...p, order: p.order + 1 }))
      shifted.unshift({
        ...normalizedIncoming,
        slug: normalizedIncoming.slug || slugify(normalizedIncoming.title),
        order: typeof normalizedIncoming.order === 'number' ? normalizedIncoming.order : 0,
      })
      return this.write({ ...current, projects: shifted })
    }

    return this.write({ ...current, projects })
  }

  deleteProject(id: string): PortfolioData {
    const current = this.read()
    const projects = current.projects.filter((p) => p.id !== id)
    return this.write({ ...current, projects })
  }

  moveProject(id: string, direction: 'up' | 'down'): PortfolioData {
    const current = this.read()
    const ordered = normalizeOrders(current.projects)
    const index = ordered.findIndex((p) => p.id === id)
    if (index < 0) return current

    const targetIndex = direction === 'up' ? index - 1 : index + 1
    if (targetIndex < 0 || targetIndex >= ordered.length) return current

    const swapped = [...ordered]
    const temp = swapped[index]
    swapped[index] = swapped[targetIndex]
    swapped[targetIndex] = temp

    const reordered = swapped.map((item, idx) => ({ ...item, order: idx }))
    return this.write({ ...current, projects: reordered })
  }

  toggleProjectFlag(id: string, flag: 'featured' | 'published'): PortfolioData {
    const current = this.read()
    const projects = current.projects.map((p) =>
      p.id === id ? { ...p, [flag]: !p[flag] } : p
    )
    return this.write({ ...current, projects })
  }

  resetToDemo(): PortfolioData {
    return this.write(cloneDemo())
  }

  exportJson(): string {
    return JSON.stringify(this.read(), null, 2)
  }

  importJson(rawJson: string): PortfolioData {
    let parsed: unknown
    try {
      parsed = JSON.parse(rawJson)
    } catch {
      throw new Error('Invalid JSON file. Please select a valid portfolio backup.')
    }
    const validated = validateData(parsed)
    if (!validated) {
      throw new Error('Backup structure is missing required settings or projects.')
    }
    return this.write(validated)
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        listener(this.read())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => {
      this.listeners.delete(listener)
      window.removeEventListener('storage', onStorage)
    }
  }
}

export const portfolioStore: PortfolioStoreAdapter = new LocalStoragePortfolioStore()
