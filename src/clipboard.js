export async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    window.prompt('Copy this text manually', value)
    return false
  }
}
