import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  FolderKanban,
  Lock,
  Moon,
  Pencil,
  Plus,
  RotateCcw,
  Settings,
  Star,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react'
import { ProjectEditorForm } from '../components/admin/ProjectEditorForm'
import { SettingsForm } from '../components/admin/SettingsForm'
import { usePortfolio } from '../hooks/usePortfolio'
import { useTheme } from '../hooks/useTheme'
import { portfolioStore } from '../services/portfolioStore'
import { Project, SiteSettings } from '../types/portfolio'

const SESSION_AUTH_KEY = 'editorial_portfolio_admin_unlocked'

type AdminTab = 'projects' | 'settings'

export function AdminPage() {
  const { settings, projects } = usePortfolio()
  const { theme, toggleTheme } = useTheme()
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(SESSION_AUTH_KEY) === 'true'
    } catch {
      return false
    }
  })
  const [pinInput, setPinInput] = useState('')
  const [pinError, setPinError] = useState('')
  const [activeTab, setActiveTab] = useState<AdminTab>('projects')
  const [editorOpen, setEditorOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const [toast, setToast] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)
  const importInputRef = useRef<HTMLInputElement | null>(null)

  const showToast = (text: string, kind: 'ok' | 'error' = 'ok') => {
    setToast({ text, kind })
    window.setTimeout(() => {
      setToast((current) => (current?.text === text ? null : current))
    }, 3200)
  }

  const handleUnlock = (event: React.FormEvent) => {
    event.preventDefault()
    if (pinInput.trim() === settings.adminPin) {
      setUnlocked(true)
      setPinError('')
      setPinInput('')
      try {
        window.sessionStorage.setItem(SESSION_AUTH_KEY, 'true')
      } catch {
        // ignore
      }
    } else {
      setPinError('Incorrect PIN. Please try again.')
    }
  }

  const handleLock = () => {
    setUnlocked(false)
    try {
      window.sessionStorage.removeItem(SESSION_AUTH_KEY)
    } catch {
      // ignore
    }
  }

  const handleSaveProject = (project: Omit<Project, 'order'> & { order?: number }) => {
    try {
      portfolioStore.upsertProject(project)
      setEditorOpen(false)
      setEditingProject(null)
      showToast(editingProject ? 'Project updated.' : 'New project published to catalogue.')
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save project.', 'error')
    }
  }

  const handleDeleteProject = (id: string) => {
    portfolioStore.deleteProject(id)
    setConfirmDeleteId(null)
    showToast('Project deleted.')
  }

  const handleSaveSettings = (updated: SiteSettings) => {
    try {
      portfolioStore.saveSettings(updated)
      showToast('Site settings saved.')
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save settings.', 'error')
    }
  }

  const handleExportJson = () => {
    const json = portfolioStore.exportJson()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`
    anchor.click()
    URL.revokeObjectURL(url)
    showToast('JSON backup exported.')
  }

  const handleImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      portfolioStore.importJson(text)
      showToast('Portfolio restored from JSON backup.')
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Invalid backup file.', 'error')
    } finally {
      event.target.value = ''
    }
  }

  const handleResetDemo = () => {
    portfolioStore.resetToDemo()
    setConfirmReset(false)
    setEditorOpen(false)
    setEditingProject(null)
    showToast('Portfolio reset to demo data.')
  }

  /* PIN Lock Screen */
  if (!unlocked) {
    return (
      <div
        className="flex min-h-screen flex-col items-center justify-center px-5 py-12"
        style={{ backgroundColor: 'var(--bg-canvas)' }}
      >
        <div
          className="w-full max-w-sm rounded-2xl border p-8"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <Lock className="h-4 w-4" />
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Site</span>
            </Link>
          </div>

          <h1
            className="mt-6 text-xl font-semibold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Portfolio Admin
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Enter your studio PIN to manage projects, images, and site copy.
          </p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-pin" className="mb-1.5 block text-xs font-medium">
                Access PIN
              </label>
              <input
                id="admin-pin"
                type="password"
                autoFocus
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value)
                  setPinError('')
                }}
                placeholder="Enter PIN"
                className="w-full rounded-lg border px-3.5 py-2.5 text-sm tracking-widest focus:outline-none"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>

            {pinError && <p className="text-xs text-red-500">{pinError}</p>}

            <button
              type="submit"
              className="w-full cursor-pointer rounded-lg py-2.5 text-xs font-semibold tracking-wide transition-opacity hover:opacity-85"
              style={{
                backgroundColor: 'var(--surface-inverse)',
                color: 'var(--text-inverse)',
              }}
            >
              Unlock Dashboard
            </button>
          </form>

          {settings.adminPin === '2026' && (
            <p
              className="mt-5 border-t pt-4 text-center text-[11px]"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-muted)',
              }}
            >
              Local demo PIN: <code className="font-semibold">2026</code>
            </p>
          )}
        </div>
      </div>
    )
  }

  const orderedProjects = [...projects].sort((a, b) => a.order - b.order)

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* Top Admin Header */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 90%, transparent)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>View Live Site</span>
            </Link>
            <span
              className="hidden h-4 w-px sm:inline-block"
              style={{ backgroundColor: 'var(--border-hairline)' }}
            />
            <span
              className="hidden text-xs font-semibold tracking-[0.12em] uppercase sm:inline-block"
              style={{ color: 'var(--text-primary)' }}
            >
              {settings.designerName} — CMS
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-primary)' }}
            >
              {theme === 'light' ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
        {/* Toast Feedback */}
        {toast && (
          <div
            role="status"
            className={`mb-6 rounded-lg border px-4 py-3 text-xs font-medium ${
              toast.kind === 'error'
                ? 'border-red-400/50 bg-red-500/10 text-red-600'
                : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
            }`}
          >
            {toast.text}
          </div>
        )}

        {/* Title & Data Backup Utilities Bar */}
        <div
          className="flex flex-col justify-between gap-5 border-b pb-6 sm:flex-row sm:items-end"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div>
            <p
              className="text-[10px] font-semibold tracking-[0.16em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Content Manager · Local Storage
            </p>
            <h1
              className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Studio Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-opacity hover:opacity-80"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
              }}
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON</span>
            </button>

            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-opacity hover:opacity-80"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
              }}
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Import JSON</span>
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />

            {confirmReset ? (
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-red-400/50 bg-red-500/10 px-2.5 py-1.5 text-xs">
                <span className="text-red-600">Reset all?</span>
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="cursor-pointer rounded bg-red-600 px-2 py-0.5 text-[11px] font-semibold text-white"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="cursor-pointer px-1 text-[11px]"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-opacity hover:opacity-80"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-secondary)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset to Demo Data</span>
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <div
            className="inline-flex rounded-lg border p-1"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            <button
              type="button"
              onClick={() => setActiveTab('projects')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor:
                  activeTab === 'projects' ? 'var(--surface-inverse)' : 'transparent',
                color:
                  activeTab === 'projects' ? 'var(--text-inverse)' : 'var(--text-secondary)',
              }}
            >
              <FolderKanban className="h-3.5 w-3.5" />
              <span>Projects ({orderedProjects.length})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('settings')
                setEditorOpen(false)
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor:
                  activeTab === 'settings' ? 'var(--surface-inverse)' : 'transparent',
                color:
                  activeTab === 'settings' ? 'var(--text-inverse)' : 'var(--text-secondary)',
              }}
            >
              <Settings className="h-3.5 w-3.5" />
              <span>Site Settings</span>
            </button>
          </div>

          {activeTab === 'projects' && !editorOpen && (
            <button
              type="button"
              onClick={() => {
                setEditingProject(null)
                setEditorOpen(true)
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-opacity hover:opacity-85"
              style={{
                backgroundColor: 'var(--surface-inverse)',
                color: 'var(--text-inverse)',
              }}
            >
              <Plus className="h-4 w-4" />
              <span>Add Project</span>
            </button>
          )}
        </div>

        {/* Active Tab Body */}
        <div className="mt-8">
          {activeTab === 'projects' ? (
            editorOpen ? (
              <ProjectEditorForm
                initialProject={editingProject}
                onSave={handleSaveProject}
                onCancel={() => {
                  setEditorOpen(false)
                  setEditingProject(null)
                }}
              />
            ) : (
              <div
                className="overflow-hidden rounded-xl border"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                {orderedProjects.length === 0 ? (
                  <div className="py-16 text-center">
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      No portfolio projects yet.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProject(null)
                        setEditorOpen(true)
                      }}
                      className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--surface-inverse)',
                        color: 'var(--text-inverse)',
                      }}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Create First Project</span>
                    </button>
                  </div>
                ) : (
                  <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                    {orderedProjects.map((project, idx) => (
                      <div
                        key={project.id}
                        className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:px-6"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <span
                            className="w-6 shrink-0 text-xs font-medium tabular-nums"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div
                            className="h-14 w-20 shrink-0 overflow-hidden rounded border"
                            style={{
                              borderColor: 'var(--border-hairline)',
                              backgroundColor: 'var(--bg-subtle)',
                            }}
                          >
                            {project.thumbnail ? (
                              <img
                                src={project.thumbnail}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            ) : null}
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3
                                className="truncate text-sm font-semibold"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {project.title}
                              </h3>
                              {!project.published && (
                                <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-600">
                                  Draft
                                </span>
                              )}
                              {project.featured && (
                                <span
                                  className="rounded px-2 py-0.5 text-[10px] font-semibold text-white"
                                  style={{ backgroundColor: 'var(--accent-violet)' }}
                                >
                                  Featured
                                </span>
                              )}
                            </div>
                            <p
                              className="mt-1 truncate text-xs"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              {project.category} · {project.client} · {project.year}
                            </p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => portfolioStore.moveProject(project.id, 'up')}
                            title="Move up"
                            aria-label={`Move ${project.title} up`}
                            className="cursor-pointer rounded-md border p-2 disabled:opacity-30"
                            style={{ borderColor: 'var(--border-hairline)' }}
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === orderedProjects.length - 1}
                            onClick={() => portfolioStore.moveProject(project.id, 'down')}
                            title="Move down"
                            aria-label={`Move ${project.title} down`}
                            className="cursor-pointer rounded-md border p-2 disabled:opacity-30"
                            style={{ borderColor: 'var(--border-hairline)' }}
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              portfolioStore.toggleProjectFlag(project.id, 'featured')
                            }
                            title={project.featured ? 'Remove featured' : 'Mark as featured'}
                            aria-label={`Toggle featured for ${project.title}`}
                            className="cursor-pointer rounded-md border p-2"
                            style={{
                              borderColor: 'var(--border-hairline)',
                              color: project.featured
                                ? 'var(--accent-violet)'
                                : 'var(--text-muted)',
                            }}
                          >
                            <Star
                              className="h-3.5 w-3.5"
                              fill={project.featured ? 'currentColor' : 'none'}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              portfolioStore.toggleProjectFlag(project.id, 'published')
                            }
                            title={project.published ? 'Set to draft' : 'Publish project'}
                            aria-label={`Toggle published for ${project.title}`}
                            className="cursor-pointer rounded-md border p-2"
                            style={{
                              borderColor: 'var(--border-hairline)',
                              color: project.published
                                ? 'var(--text-primary)'
                                : 'var(--text-muted)',
                            }}
                          >
                            {project.published ? (
                              <Eye className="h-3.5 w-3.5" />
                            ) : (
                              <EyeOff className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingProject(project)
                              setEditorOpen(true)
                            }}
                            title="Edit project"
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium"
                            style={{
                              borderColor: 'var(--border-hairline)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>

                          {confirmDeleteId === project.id ? (
                            <div className="inline-flex items-center gap-1 rounded-md border border-red-400/50 bg-red-500/10 px-2 py-1 text-xs">
                              <button
                                type="button"
                                onClick={() => handleDeleteProject(project.id)}
                                className="cursor-pointer rounded bg-red-600 px-2 py-0.5 text-[11px] font-semibold text-white"
                              >
                                Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="cursor-pointer px-1 text-[11px]"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(project.id)}
                              title="Delete project"
                              aria-label={`Delete ${project.title}`}
                              className="cursor-pointer rounded-md border p-2 text-red-500"
                              style={{ borderColor: 'var(--border-hairline)' }}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          ) : (
            <SettingsForm settings={settings} onSave={handleSaveSettings} />
          )}
        </div>
      </main>
    </div>
  )
}
