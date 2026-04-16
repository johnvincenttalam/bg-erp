// Lightweight Result helper for actions that may fail.
// Lets the presentation layer pattern-match without try/catch noise.

export const ok = (value) => ({ ok: true, value })
export const err = (error) => ({ ok: false, error })

export async function attempt(fn) {
  try { return ok(await fn()) }
  catch (error) { return err(error) }
}
