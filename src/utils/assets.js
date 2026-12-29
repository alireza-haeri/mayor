const baseUrl = import.meta.env.BASE_URL || '/'

export function publicAsset(path = '') {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl
  const cleanPath = String(path).startsWith('/') ? String(path).slice(1) : String(path)
  return `${cleanBase}/${cleanPath}`
}
