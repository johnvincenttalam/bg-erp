import { demoAccounts } from '../seed/auth.seed.js'
import { simulateLatency } from '../http/latency.js'
import { readJSON, writeJSON, remove } from '../storage/localStore.js'

const SESSION_KEY = 'cis.auth.session'

export const authRepository = {
  async findByCredentials(email, password) {
    await simulateLatency(300, 600)
    const match = demoAccounts.find(
      a => a.email.toLowerCase() === String(email).toLowerCase() && a.password === password
    )
    if (!match) return null
    const { password: _, ...safe } = match
    return safe
  },

  listPublicAccounts() {
    return demoAccounts.map(({ password, ...rest }) => rest)
  },

  saveSession(user) { writeJSON(SESSION_KEY, user) },
  loadSession() { return readJSON(SESSION_KEY) },
  clearSession() { remove(SESSION_KEY) }
}
