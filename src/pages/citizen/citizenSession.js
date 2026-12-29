import { citizenProfile } from '../../data/demoData.js'

export const CITIZEN_SESSION_KEY = 'mehriz-citizen-session-v1'
export const CITIZEN_PROFILE_KEY = 'mehriz-citizen-profile-v1'
export const CITIZEN_REQUESTS_KEY = 'mehriz-citizen-requests-v1'

const persianDigits = '۰۱۲۳۴۵۶۷۸۹'
const arabicDigits = '٠١٢٣٤٥٦٧٨٩'

export function normalizeDigits(value = '') {
  return String(value)
    .replace(/[۰-۹]/g, (d) => String(persianDigits.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(arabicDigits.indexOf(d)))
    .replace(/\D/g, '')
}

export function formatPhone(value = '') {
  const digits = normalizeDigits(value)
  if (digits.length !== 11) return value
  return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`
}

export function isValidMobile(value = '') {
  const digits = normalizeDigits(value)
  return digits.length === 11 && digits.startsWith('09')
}

function readJson(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // محیط نمایشی؛ در صورت نبود حافظه مرورگر، پنل همچنان کار می‌کند.
  }
  try {
    window.dispatchEvent(new Event('mehriz-citizen-session-changed'))
  } catch {
    // رویداد فقط برای همگام‌سازی نمایشی نام کاربر در قاب پنل است.
  }
}

export function getCitizenSession() {
  return readJson(CITIZEN_SESSION_KEY)
}

export function saveCitizenSession(session) {
  writeJson(CITIZEN_SESSION_KEY, session)
  return session
}

export function clearCitizenSession() {
  try {
    localStorage.removeItem(CITIZEN_SESSION_KEY)
  } catch {
    // بدون حافظه مرورگر هم خروج نمایشی انجام می‌شود.
  }
  try {
    window.dispatchEvent(new Event('mehriz-citizen-session-changed'))
  } catch {
    // بدون محیط مرورگر، رویداد لازم نیست.
  }
}

export function getCitizenProfile(session = getCitizenSession()) {
  const saved = readJson(CITIZEN_PROFILE_KEY) || {}
  return {
    ...citizenProfile,
    ...saved,
    name: saved.name || session?.name || citizenProfile.name,
    phone: saved.phone || session?.phone || citizenProfile.phone,
  }
}

export function saveCitizenProfile(profile) {
  writeJson(CITIZEN_PROFILE_KEY, profile)
  const session = getCitizenSession()
  if (session) saveCitizenSession({ ...session, name: profile.name, phone: profile.phone })
  return profile
}

export function getLocalCitizenRequests() {
  const items = readJson(CITIZEN_REQUESTS_KEY)
  return Array.isArray(items) ? items : []
}

export function saveLocalCitizenRequest(request) {
  const current = getLocalCitizenRequests().filter((item) => item.code !== request.code)
  writeJson(CITIZEN_REQUESTS_KEY, [request, ...current])
  return request
}

const legacyNextMap = {
  '/car-tax': '/citizen/bills/car',
  '/property-tax': '/citizen/bills/property',
  '/urban-permits': '/citizen/permits',
  '/citizen137': '/citizen/requests/new',
  '/banners': '/citizen/banners',
  '/street-naming': '/citizen/street-naming',
  '/citizen-portal': '/citizen',
}

export function sanitizeCitizenNext(next) {
  if (!next || typeof next !== 'string') return '/citizen'
  let decoded = next
  try {
    decoded = decodeURIComponent(next)
  } catch {
    return '/citizen'
  }
  if (legacyNextMap[decoded]) return legacyNextMap[decoded]
  if (decoded.startsWith('/citizen') && !decoded.startsWith('//')) return decoded
  return '/citizen'
}

export function citizenLoginUrl(next = '/citizen') {
  return `/citizen-login?next=${encodeURIComponent(sanitizeCitizenNext(next))}`
}
