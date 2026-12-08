export const api = import.meta.env.VITE_API_URL || 'http://localhost:3333'
export const picture = path => new URL(path, api).href
export const isSale = p => p.discont_price > 0 && p.discont_price < p.price
export const price = p => isSale(p) ? p.discont_price : p.price

export async function request(path, fields) {
  const response = await fetch(api + path, fields && {
    method: 'POST',
    body: new URLSearchParams(fields),
  })
  if (!response.ok) throw new Error('The server did not respond successfully.')
  const data = await response.json()
  if (data.status === 'ERR' || (fields && data.status !== 'OK')) throw new Error('The server could not process this request.')
  return data
}
