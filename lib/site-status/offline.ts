/**
 * Takes the whole site offline. While true, every page and API route answers
 * 503 before any session or database access. Set to false to bring it back.
 */
export const SITE_OFFLINE = true

const OFFLINE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>503 Service Unavailable</title>
<style>
  body { font-family: system-ui, sans-serif; color: #1f2937; margin: 0; min-height: 100vh; display: grid; place-content: center; text-align: center; padding: 24px; }
</style>
</head>
<body>
<h1>503 Service Unavailable</h1>
<p>Serra Privacy is currently unavailable.</p>
</body>
</html>`

export function createOfflineResponse(pathname: string): Response {
  const init = { status: 503, headers: { 'cache-control': 'no-store' } }

  if (pathname.startsWith('/api/')) {
    return Response.json({ error: 'Service Unavailable' }, init)
  }

  return new Response(OFFLINE_HTML, {
    ...init,
    headers: { ...init.headers, 'content-type': 'text/html; charset=utf-8' },
  })
}
