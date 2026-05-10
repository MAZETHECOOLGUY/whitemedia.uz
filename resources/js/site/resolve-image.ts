export function resolveImage(path: string | null | undefined): string | null {
  if (!path) return null
  if (/^https?:\/\//.test(path)) return path
  if (path.startsWith('/')) return path
  if (path.startsWith('img/')) return `/${path}`
  return `/storage/${path}`
}
