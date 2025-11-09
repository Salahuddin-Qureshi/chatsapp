const STORAGE_KEY = 'chatsapp.session'

export const saveSession = (payload) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      accessToken: payload.accessToken,
      refreshToken: payload.refreshToken,
      user: payload.user,
      timestamp: Date.now(),
    }),
  )
}

export const getSession = () => {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export const clearSession = () => {
  localStorage.removeItem(STORAGE_KEY)
}

