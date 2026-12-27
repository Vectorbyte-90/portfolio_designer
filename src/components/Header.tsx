import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { PROJECT_CATEGORIES, ProjectCategory } from '../types/portfolio'
import { ThemeMode } from '../hooks/useTheme'

export type FilterValue = 'All' | ProjectCategory

interface HeaderProps {
  designerName: string
  activeCategory: FilterValue
  onSelectCategory: (category: FilterValue) => void
  categoryCounts: Record<FilterValue, number>
  theme: ThemeMode
  onToggleTheme: () => void
}

const FILTERS: FilterValue[] = ['All', ...PROJECT_CATEGORIES]

export function Header({
  designerName,
  activeCategory,
  onSelectCategory,
  categoryCounts,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleCategoryClick = (category: FilterValue) => {
    onSelectCategory(category)
    setMobileOpen(false)
    const workSection = document.getElementById('work')
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 88%, transparent)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Wordmark */}
        <a
          href="#top"
          onClick={() => onSelectCategory('All')}
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-[0.14em] uppercase"
          style={{ color: 'var(--text-primary)' }}
        >
          <span
            className="inline-block h-2 w-2 rounded-full transition-transform duration-200 group-hover:scale-125"
            style={{ backgroundColor: 'var(--text-primary)' }}
          />
          <span>{designerName}</span>
        </a>

        {/* Desktop category filters */}
        <nav aria-label="Portfolio categories" className="hidden items-center gap-1 lg:flex">
          {FILTERS.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryClick(category)}
                className="relative cursor-pointer px-3 py-1.5 text-xs font-medium tracking-wide transition-colors duration-150"
                style={{
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                <span>{category}</span>
                <sup
                  className="ml-0.5 text-[10px] font-normal tabular-nums"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {String(categoryCounts[category] ?? 0).padStart(2, '0')}
                </sup>
                {isActive && (
                  <span
                    className="absolute inset-x-3 -bottom-[17px] h-[1.5px]"
                    style={{ backgroundColor: 'var(--text-primary)' }}
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* Right navigation & controls */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden items-center gap-6 md:flex">
            <a
              href="#about"
              className="text-xs font-medium tracking-wide transition-opacity hover:opacity-70"
              style={{ color: 'var(--text-secondary)' }}
            >
              About
            </a>
            <a
              href="#contact"
              className="text-xs font-medium tracking-wide transition-opacity hover:opacity-70"
              style={{ color: 'var(--text-secondary)' }}
            >
              Contact
            </a>
          </div>

          <div
            className="hidden h-4 w-px md:block"
            style={{ backgroundColor: 'var(--border-hairline)' }}
          />

          {/* Canvas theme toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} canvas`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} canvas`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors duration-150 hover:opacity-80"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          </button>

          {/* Discreet Admin link */}
          <Link
            to="/admin"
            className="hidden text-[11px] font-medium tracking-[0.08em] uppercase transition-colors hover:underline sm:inline-block"
            style={{ color: 'var(--text-muted)' }}
          >
            Admin
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded border lg:hidden"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="border-t px-5 py-5 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <p
            className="mb-3 text-[10px] font-semibold tracking-[0.14em] uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Filter Catalogue
          </p>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryClick(category)}
                  className="cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    borderColor: isActive ? 'var(--border-strong)' : 'var(--border-hairline)',
                    backgroundColor: isActive ? 'var(--surface-inverse)' : 'transparent',
                    color: isActive ? 'var(--text-inverse)' : 'var(--text-secondary)',
                  }}
                >
                  {category} ({categoryCounts[category] ?? 0})
                </button>
              )
            })}
          </div>
          <div
            className="mt-5 flex items-center justify-between border-t pt-4 text-xs font-medium"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div className="flex items-center gap-5">
              <a
                href="#about"
                onClick={() => setMobileOpen(false)}
                style={{ color: 'var(--text-primary)' }}
              >
                About
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                style={{ color: 'var(--text-primary)' }}
              >
                Contact
              </a>
            </div>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="text-[11px] tracking-[0.1em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Admin →
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
