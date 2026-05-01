export type MeResponse = { user: { id: number; username: string } }

/**
 * Fetches the current session user, or null if not authenticated.
 */
export async function fetchMe(): Promise<MeResponse | null> {
  const res = await fetch('/api/me', { credentials: 'include' })
  if (res.status === 401) {
    return null
  }
  if (!res.ok) {
    throw new Error('Failed to load session')
  }
  return (await res.json()) as MeResponse
}

/**
 * Attempts login; returns the user on success or an error message on failure.
 */
export async function login(
  username: string,
  password: string,
): Promise<{ ok: true; user: { id: number; username: string } } | { ok: false; error: string }> {
  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ username, password }),
  })
  const data = (await res.json().catch(() => ({}))) as { user?: { id: number; username: string }; error?: string }
  if (!res.ok) {
    return { ok: false, error: typeof data.error === 'string' ? data.error : 'Login failed' }
  }
  if (!data.user) {
    return { ok: false, error: 'Invalid response' }
  }
  return { ok: true, user: data.user }
}

/**
 * Clears the server session.
 */
export async function logout(): Promise<void> {
  const res = await fetch('/api/logout', { method: 'POST', credentials: 'include' })
  if (!res.ok) {
    throw new Error('Logout failed')
  }
}
