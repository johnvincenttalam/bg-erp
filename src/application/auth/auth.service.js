import { authRepository } from '@/infrastructure/repositories/auth.repository.js'
import { createUser } from '@/domain/auth/user.js'

export class AuthError extends Error {
  constructor(message, code) { super(message); this.code = code }
}

export const authService = {
  async login({ email, password }) {
    const account = await authRepository.findByCredentials(email, password)
    if (!account) throw new AuthError('Invalid email or password.', 'AUTH_INVALID')

    const user = createUser({ ...account, loginAt: new Date().toISOString() })
    authRepository.saveSession(user)
    return user
  },

  logout() {
    authRepository.clearSession()
  },

  restoreSession() {
    const raw = authRepository.loadSession()
    if (!raw) return null
    try { return createUser(raw) } catch { authRepository.clearSession(); return null }
  },

  listDemoAccounts() {
    return authRepository.listPublicAccounts()
  }
}
