import process from 'node:process'

const DEFAULT_RENDER_ENDPOINT = 'https://serverinvestment.onrender.com'
const LOCAL_FALLBACK_ENDPOINT = 'http://localhost:3001'

function normalizeBase(url) {
  return String(url || '').trim().replace(/\/+$/, '')
}

async function forwardRequest(targetUrl, req) {
  const headers = {
    'Content-Type': 'application/json',
  }

  const fetchOptions = {
    method: req.method,
    headers,
  }

  if (req.method !== 'GET' && req.method !== 'HEAD' && req.body !== undefined) {
    fetchOptions.body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body)
  }

  const response = await fetch(targetUrl, fetchOptions)
  const text = await response.text()
  let data
  try {
    data = JSON.parse(text)
  } catch {
    data = { ok: response.ok, raw: text }
  }

  return { status: response.status, data }
}

export default async function handler(req, res) {
  // Reconstruct the /api/... path from Vercel catch-all param or req.url
  const pathSegments = Array.isArray(req.query?.path)
    ? req.query.path.join('/')
    : req.query?.path || ''

  const urlObj = new URL(req.url, 'http://localhost')
  const apiPath = pathSegments ? `/api/${pathSegments}` : urlObj.pathname
  const queryParams = new URLSearchParams(urlObj.search)
  queryParams.delete('path')
  const queryString = queryParams.toString() ? `?${queryParams.toString()}` : ''

  const primaryBase = normalizeBase(
    process.env.SERVER_ENDPOINT || DEFAULT_RENDER_ENDPOINT
  )
  const fallbackBase = normalizeBase(LOCAL_FALLBACK_ENDPOINT)

  try {
    const primaryResult = await forwardRequest(
      `${primaryBase}${apiPath}${queryString}`,
      req
    )
    if (primaryResult.status < 500) {
      return res.status(primaryResult.status).json(primaryResult.data)
    }
    throw new Error(`Primary server returned ${primaryResult.status}`)
  } catch (primaryErr) {
    // Fallback to local backend if Render endpoint fails
    try {
      const fallbackResult = await forwardRequest(
        `${fallbackBase}${apiPath}${queryString}`,
        req
      )
      return res.status(fallbackResult.status).json(fallbackResult.data)
    } catch {
      return res.status(502).json({
        ok: false,
        error: `Both primary (${primaryBase}) and local fallback backend failed: ${primaryErr.message}`,
      })
    }
  }
}
