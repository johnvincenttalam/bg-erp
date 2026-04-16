/**
 * @typedef {Object} User
 * @property {string} email
 * @property {string} name
 * @property {string} role
 * @property {string} agency
 * @property {string} [loginAt] ISO timestamp
 */

import { Role } from './roles.js'

const VALID_ROLES = new Set(Object.values(Role))

/**
 * Build a User entity from a raw record. Throws if invariants are violated.
 * Domain entities are plain objects — the factory is the validator.
 */
export function createUser({ email, name, role, agency, loginAt }) {
  if (!email || !name) throw new Error('User: email and name are required')
  if (!VALID_ROLES.has(role)) throw new Error(`User: unknown role "${role}"`)
  return Object.freeze({ email, name, role, agency, loginAt })
}

export function userInitials(user) {
  if (!user?.name) return ''
  return user.name
    .split(' ')
    .map(p => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}
