// Simulate network latency for mock repositories so the UI's
// async / loading states are realistic. Swap for a real HTTP
// client by replacing the calls in repositories.

const DEFAULT_MIN = 80
const DEFAULT_MAX = 240

export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export function simulateLatency(min = DEFAULT_MIN, max = DEFAULT_MAX) {
  const ms = Math.floor(min + Math.random() * (max - min))
  return delay(ms)
}
