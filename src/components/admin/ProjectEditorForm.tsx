import { useState } from 'react'
import { ArrowDown, ArrowUp, ImagePlus, Plus, Trash2, Upload, X } from 'lucide-react'
import {
  GalleryImage,
  PROJECT_CATEGORIES,
  Project,
  ProjectCategory,
} from '../../types/portfolio'
import { fileToCompressedDataUrl } from '../../utils/imageUpload'

interface ProjectEditorFormProps {
  initialProject: Project | null
  onSave: (project: Omit<Project, 'order'> & { order?: number }) => void
  onCancel: () => void
}

export function ProjectEditorForm({
  initialProject,
  onSave,
  onCancel,
}: ProjectEditorFormProps) {
  const [title, setTitle] = useState(initialProject?.title ?? '')
  const [category, setCategory] = useState<ProjectCategory>(
    initialProject?.category ?? 'Branding'
  )
  const [year, setYear] = useState(initialProject?.year ?? String(new Date().getFullYear()))
  const [client, setClient] = useState(initialProject?.client ?? '')
  const [role, setRole] = useState(initialProject?.role ?? 'Graphic Designer')
  const [deliverablesText, setDeliverablesText] = useState(
    initialProject?.deliverables.join(', ') ?? ''
  )
  const [toolsText, setToolsText] = useState(
    initialProject?.tools.join(', ') ?? 'Illustrator, InDesign'
  )
  const [description, setDescription] = useState(initialProject?.description ?? '')
  const [problem, setProblem] = useState(initialProject?.problem ?? '')
  const [solution, setSolution] = useState(initialProject?.solution ?? '')
  const [thumbnail, setThumbnail] = useState(initialProject?.thumbnail ?? '')
  const [gallery, setGallery] = useState<GalleryImage[]>(initialProject?.gallery ?? [])
  const [newGalleryUrl, setNewGalleryUrl] = useState('')
  const [newGalleryCaption, setNewGalleryCaption] = useState('')
  const [featured, setFeatured] = useState(initialProject?.featured ?? false)
  const [published, setPublished] = useState(initialProject?.published ?? true)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)

  const handleThumbnailUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    setUploadError(null)
    setUploading(true)
    try {
      const dataUrl = await fileToCompressedDataUrl(file)
      setThumbnail(dataUrl)
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Failed to process image.')
    } finally {
      setUploading(false)
      event.target.value = ''
    }
  }

  const handleGalleryFilesUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    if (files.length === 0) return
    setUploadError(null)
    setUploading(true)
    try {
      const converted = await Promise.all(
        files.map(async (file, idx) => ({
          id: `gal-${Date.now()}-${idx}`,
          url: await fileToCompressedDataUrl(file),
          caption: file.name.replace(/\.[^.]+$/, ''),
        }))
      )
      setGallery((prev) => [...prev, ...converted])
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Failed to process gallery image.')
    } finally {
      setUploading(false)
      event.target.value = ''
    }
  }

  const handleAddGalleryUrl = () => {
    const trimmed = newGalleryUrl.trim()
    if (!trimmed) return
    setGallery((prev) => [
      ...prev,
      {
        id: `gal-${Date.now()}`,
        url: trimmed,
        caption: newGalleryCaption.trim() || undefined,
      },
    ])
    setNewGalleryUrl('')
    setNewGalleryCaption('')
  }

  const handleMoveGallery = (index: number, direction: 'up' | 'down') => {
    const target = direction === 'up' ? index - 1 : index + 1
    if (target < 0 || target >= gallery.length) return
    const next = [...gallery]
    const temp = next[index]
    next[index] = next[target]
    next[target] = temp
    setGallery(next)
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!title.trim()) return

    const deliverables = deliverablesText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)

    const tools = toolsText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)

    onSave({
      id: initialProject?.id ?? `proj-${Date.now()}`,
      slug: initialProject?.slug ?? '',
      title: title.trim(),
      category,
      year: year.trim() || String(new Date().getFullYear()),
      client: client.trim() || 'Independent',
      role: role.trim() || 'Graphic Designer',
      deliverables,
      tools,
      description: description.trim(),
      problem: problem.trim(),
      solution: solution.trim(),
      thumbnail: thumbnail.trim(),
      gallery,
      featured,
      published,
      order: initialProject?.order,
    })
  }

  const inputStyle = {
    borderColor: 'var(--border-hairline)',
    backgroundColor: 'var(--bg-canvas)',
    color: 'var(--text-primary)',
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border p-6 sm:p-8"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-elevated)',
      }}
    >
      <div
        className="mb-6 flex items-center justify-between border-b pb-4"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div>
          <p
            className="text-[10px] font-semibold tracking-[0.14em] uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            {initialProject ? 'Editing Case Study' : 'New Case Study'}
          </p>
          <h2 className="mt-1 text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
            {initialProject ? initialProject.title : 'Add Portfolio Project'}
          </h2>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border"
          style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
          aria-label="Cancel editing"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {uploadError && (
        <div className="mb-5 rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs text-red-600">
          {uploadError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-medium" htmlFor="proj-title">
            Project Title *
          </label>
          <input
            id="proj-title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. AURA — Typography Exhibition"
            className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
            style={inputStyle}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium" htmlFor="proj-category">
            Category
          </label>
          <select
            id="proj-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ProjectCategory)}
            className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
            style={inputStyle}
          >
            {PROJECT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium" htmlFor="proj-year">
            Year
          </label>
          <input
            id="proj-year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="2026"
            className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
            style={inputStyle}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium" htmlFor="proj-client">
            Client
          </label>
          <input
            id="proj-client"
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="e.g. Kunsthalle Basel"
            className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
            style={inputStyle}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium" htmlFor="proj-role">
            Role
          </label>
          <input
            id="proj-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g. Lead Brand Designer"
            className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
            style={inputStyle}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium" htmlFor="proj-deliverables">
            Deliverables (comma-separated)
          </label>
          <input
            id="proj-deliverables"
            value={deliverablesText}
            onChange={(e) => setDeliverablesText(e.target.value)}
            placeholder="Visual Identity, Print Catalogue, Signage"
            className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
            style={inputStyle}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium" htmlFor="proj-tools">
            Tools Used (comma-separated)
          </label>
          <input
            id="proj-tools"
            value={toolsText}
            onChange={(e) => setToolsText(e.target.value)}
            placeholder="Illustrator, InDesign, Photoshop"
            className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
            style={inputStyle}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-medium" htmlFor="proj-description">
            Short Description (shown on catalogue grid)
          </label>
          <textarea
            id="proj-description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Concise 1–2 sentence overview of the project..."
            className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
            style={inputStyle}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium" htmlFor="proj-problem">
            Problem / Challenge
          </label>
          <textarea
            id="proj-problem"
            rows={3}
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="What problem or design brief did the client bring?"
            className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
            style={inputStyle}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium" htmlFor="proj-solution">
            Solution / Outcome
          </label>
          <textarea
            id="proj-solution"
            rows={3}
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            placeholder="How did the visual identity, grid, or packaging resolve it?"
            className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
            style={inputStyle}
          />
        </div>
      </div>

      {/* Thumbnail Image (URL or Local Upload) */}
      <div
        className="mt-7 border-t pt-6"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <p className="mb-3 text-xs font-semibold tracking-wider uppercase">
          Thumbnail Cover Image
        </p>
        <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-12">
          <div className="space-y-3 sm:col-span-8">
            <input
              id="proj-thumbnail-url"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              placeholder="Paste image URL (e.g. /projects/koma-identity.jpg or https://...)"
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
              style={inputStyle}
            />
            <div className="flex flex-wrap items-center gap-3">
              <label
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-opacity hover:opacity-80"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--text-primary)',
                }}
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{uploading ? 'Processing...' : 'Upload Local Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleThumbnailUpload}
                  className="hidden"
                />
              </label>
              {thumbnail && (
                <button
                  type="button"
                  onClick={() => setThumbnail('')}
                  className="cursor-pointer text-xs text-red-500 hover:underline"
                >
                  Clear Thumbnail
                </button>
              )}
            </div>
          </div>

          <div
            className="aspect-[4/3] overflow-hidden rounded-lg border sm:col-span-4"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-subtle)',
            }}
          >
            {thumbnail ? (
              <img src={thumbnail} alt="Thumbnail preview" className="h-full w-full object-cover" />
            ) : (
              <div
                className="flex h-full items-center justify-center text-[11px]"
                style={{ color: 'var(--text-muted)' }}
              >
                No preview
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Multiple Gallery Images */}
      <div
        className="mt-7 border-t pt-6"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold tracking-wider uppercase">
            Case Study Gallery Images ({gallery.length})
          </p>
          <label
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-80"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--text-primary)',
            }}
          >
            <ImagePlus className="h-3.5 w-3.5" />
            <span>Upload Gallery Images</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryFilesUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Add Gallery Image by URL */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
          <input
            value={newGalleryUrl}
            onChange={(e) => setNewGalleryUrl(e.target.value)}
            placeholder="Gallery image URL..."
            className="rounded-lg border px-3 py-2 text-xs focus:outline-none sm:col-span-5"
            style={inputStyle}
          />
          <input
            value={newGalleryCaption}
            onChange={(e) => setNewGalleryCaption(e.target.value)}
            placeholder="Optional caption..."
            className="rounded-lg border px-3 py-2 text-xs focus:outline-none sm:col-span-5"
            style={inputStyle}
          />
          <button
            type="button"
            onClick={handleAddGalleryUrl}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold sm:col-span-2"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add</span>
          </button>
        </div>

        {/* Existing Gallery Items */}
        {gallery.length > 0 && (
          <div className="mt-4 space-y-2.5">
            {gallery.map((item, idx) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-canvas)',
                }}
              >
                <img
                  src={item.url}
                  alt={item.caption || ''}
                  className="h-14 w-20 shrink-0 rounded border object-cover"
                  style={{ borderColor: 'var(--border-hairline)' }}
                />
                <input
                  value={item.caption ?? ''}
                  onChange={(e) => {
                    const value = e.target.value
                    setGallery((prev) =>
                      prev.map((g) => (g.id === item.id ? { ...g, caption: value } : g))
                    )
                  }}
                  placeholder="Plate caption..."
                  className="flex-1 rounded border px-3 py-1.5 text-xs focus:outline-none"
                  style={inputStyle}
                />
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMoveGallery(idx, 'up')}
                    className="cursor-pointer rounded border p-1.5 disabled:opacity-30"
                    style={{ borderColor: 'var(--border-hairline)' }}
                    aria-label="Move image up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === gallery.length - 1}
                    onClick={() => handleMoveGallery(idx, 'down')}
                    className="cursor-pointer rounded border p-1.5 disabled:opacity-30"
                    style={{ borderColor: 'var(--border-hairline)' }}
                    aria-label="Move image down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setGallery((prev) => prev.filter((g) => g.id !== item.id))}
                    className="cursor-pointer rounded border p-1.5 text-red-500"
                    style={{ borderColor: 'var(--border-hairline)' }}
                    aria-label="Remove image"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Status Flags & Submit */}
      <div
        className="mt-7 flex flex-col justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="flex flex-wrap items-center gap-6">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="h-4 w-4 accent-[#141414]"
            />
            <span>Published (visible on live portfolio)</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 accent-[#6D3BF0]"
            />
            <span>Featured project</span>
          </label>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-lg border px-4 py-2 text-xs font-medium"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-lg px-5 py-2 text-xs font-semibold transition-opacity hover:opacity-85"
            style={{
              backgroundColor: 'var(--surface-inverse)',
              color: 'var(--text-inverse)',
            }}
          >
            {initialProject ? 'Save Project Changes' : 'Create Project'}
          </button>
        </div>
      </div>
    </form>
  )
}
