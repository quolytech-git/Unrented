// Vite proxies the API in development. VITE_API_URL overrides its address.
const server = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? '' : 'https://unrented-api.quolytech.com')
export const endpoint = server + '/api.php'

export async function api(action, data = {}) {
  const response = await fetch(endpoint + '?action=' + action, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', 'X-Unrented': '1' },
    body: JSON.stringify(data),
  })
  const result = await response.json().catch(() => null)
  if (!response.ok || !result) throw new Error(result?.error || 'Database service unavailable.')
  return result
}

export async function submit(action, data) {
  try {
    return await api(action, data)
  } catch (error) {
    window.alert(error.message)
    return null
  }
}
