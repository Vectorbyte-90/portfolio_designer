export function resolveAssetUrl(url: string): string {
  const trimmed = url.trim()
  if (!trimmed) return ''

  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:')
  ) {
    return trimmed
  }

  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`

  // If the URL is already prefixed with the active base path, return it directly
  if (normalizedBase !== '/' && trimmed.startsWith(normalizedBase)) {
    return trimmed
  }

  const withoutLeadingSlash = trimmed.replace(/^\/+/, '')
  return `${normalizedBase}${withoutLeadingSlash}`
}
