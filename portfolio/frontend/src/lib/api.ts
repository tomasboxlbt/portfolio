
/**
 * Decide envío de contacto:
 * - Si VITE_ENABLE_API=true -> POST a Flask
 * - Si false -> mailto:
 */
export async function sendContact({ name, email, message }){
  const useApi = import.meta.env.VITE_ENABLE_API === 'true' || import.meta.env.VITE_ENABLE_API === true
  if (!useApi){
    const subject = encodeURIComponent('Contacto desde portfolio')
    const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\nMensaje: ${message}`)
    window.location.href = `mailto:{{EMAIL_CONTACTO}}?subject=${subject}&body=${body}`
    return
  }

  const base = import.meta.env.VITE_API_BASE || 'http://localhost:5000'
  const res = await fetch(`${base}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, message })
  })
  if (!res.ok) throw new Error('Network error')
  return await res.json()
}
