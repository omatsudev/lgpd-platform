import { createOfflineResponse } from '@/lib/site-status/offline'
import { describe, expect, it } from 'vitest'

describe('createOfflineResponse', () => {
  it('answers pages with an uncached 503 HTML page', async () => {
    const response = createOfflineResponse('/')
    expect(response.status).toBe(503)
    expect(response.headers.get('cache-control')).toBe('no-store')
    expect(response.headers.get('content-type')).toContain('text/html')
    expect(await response.text()).toContain('503 Service Unavailable')
  })

  it('answers API routes with an uncached 503 JSON body', async () => {
    const response = createOfflineResponse('/api/leads')
    expect(response.status).toBe(503)
    expect(response.headers.get('cache-control')).toBe('no-store')
    expect(await response.json()).toEqual({ error: 'Service Unavailable' })
  })
})
