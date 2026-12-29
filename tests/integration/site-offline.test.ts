import { updateSession } from '@/lib/supabase/middleware'
import { proxy } from '@/proxy'
import { NextRequest } from 'next/server'
import { expect, it, vi } from 'vitest'

vi.mock('@/lib/supabase/middleware', () => ({ updateSession: vi.fn() }))

it.each([
  ['GET', '/'],
  ['GET', '/login'],
  ['GET', '/dashboard'],
  ['POST', '/api/auth/login'],
  ['GET', '/api/cron/scan-notifications'],
])('answers %s %s with 503 without touching the session', async (method, path) => {
  const response = await proxy(new NextRequest(`https://www.serraprivacy.com${path}`, { method }))
  expect(response.status).toBe(503)
  expect(updateSession).not.toHaveBeenCalled()
})
