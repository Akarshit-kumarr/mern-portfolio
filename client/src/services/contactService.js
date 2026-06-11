const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export async function sendContactMessage(formData) {
  const res = await fetch(`${API_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to send message')
  return data
}
