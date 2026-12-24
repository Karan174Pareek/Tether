const PENDING_INVITE_KEY = 'tether_pending_invite_code'

export function readInviteCodeFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search)
    const raw = params.get('pod')
    return raw ? raw.trim().toUpperCase() : null
  } catch {
    return null
  }
}

export function savePendingInviteCode(code) {
  try {
    if (code) {
      window.localStorage.setItem(PENDING_INVITE_KEY, code.trim().toUpperCase())
    } else {
      window.localStorage.removeItem(PENDING_INVITE_KEY)
    }
  } catch {
    // Ignore storage errors.
  }
}

export function getPendingInviteCode() {
  try {
    return window.localStorage.getItem(PENDING_INVITE_KEY) || null
  } catch {
    return null
  }
}

export function clearInviteQueryFromUrl() {
  try {
    const url = new URL(window.location.href)
    if (!url.searchParams.has('pod')) return
    url.searchParams.delete('pod')
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`)
  } catch {
    // Ignore history errors.
  }
}

export function getInitials(name) {
  const clean = (name || '').trim()
  if (!clean) return 'ME'
  const parts = clean.split(/\s+/).filter(Boolean)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}
