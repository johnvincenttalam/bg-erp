// Tiny, monotonic id helper for generated entities.
// Real backend would assign these — this exists so the domain
// stays self-contained for in-memory use.

let counter = 1

export function nextId(prefix = 'ID') {
  const ts = Date.now().toString(36).toUpperCase()
  return `${prefix}-${ts}-${counter++}`
}
