// Thin, defensive wrapper over window.localStorage.
// Centralizing access here keeps stores/services free of
// browser-API concerns.

export function readJSON(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* quota or disabled — silently ignore in prototype */
  }
}

export function remove(key) {
  try { localStorage.removeItem(key) } catch { /* no-op */ }
}
