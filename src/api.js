export const endpoint = import.meta.env.BASE_URL + 'api.php'

export async function api(action, data = {}) {
  const response = await fetch(endpoint + '?action=' + action, {
    method: 'POST',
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
