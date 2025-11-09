const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api'

const defaultHeaders = {
  'Content-Type': 'application/json',
}

const parseResponse = async (response) => {
  if (response.status === 204) {
    return null
  }

  const data = await response.json().catch(() => null)
  if (!response.ok) {
    const message = data?.error || 'Something went wrong'
    const details = data?.details
    const error = new Error(message)
    error.status = response.status
    error.details = details
    throw error
  }

  return data
}

export const apiRequest = async (path, { headers, token, ...options } = {}) => {
  const mergedHeaders = {
    ...defaultHeaders,
    ...headers,
  }

  if (token) {
    mergedHeaders.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: mergedHeaders,
  })

  return parseResponse(response)
}

export const getApiBaseUrl = () => API_BASE_URL

