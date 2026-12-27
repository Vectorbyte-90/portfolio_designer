export type ProjectCategory = 'Branding' | 'Editorial' | 'Packaging' | 'Digital'

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Branding',
  'Editorial',
  'Packaging',
  'Digital',
]

export interface GalleryImage {
  id: string
  url: string
  caption?: string
}

export interface Project {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  year: string
  client: string
  role: string
  deliverables: string[]
  tools: string[]
  description: string
  problem: string
  solution: string
  thumbnail: string
  gallery: GalleryImage[]
  featured: boolean
  published: boolean
  order: number
}

export interface SocialLink {
  id: string
  label: string
  url: string
}

export interface SiteSettings {
  designerName: string
  roleBadge: string
  headline: string
  availabilityText: string
  isAvailable: boolean
  location: string
  bio: string
  services: string[]
  tools: string[]
  ctaWords: [string, string, string]
  ctaSubtext: string
  ctaButtonLabel: string
  email: string
  socialLinks: SocialLink[]
  adminPin: string
}

export interface PortfolioData {
  version: number
  settings: SiteSettings
  projects: Project[]
}
