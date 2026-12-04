import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

interface RedirectRule {
  old_url: string
  new_url: string
  type: number
}

const REDIRECT_CACHE_TTL_MS = 5 * 60 * 1000 // 5 minutes
const REDIRECT_ERROR_COOLDOWN_MS = 2 * 60 * 1000 // 2 minutes backoff on failure
const REDIRECT_FETCH_TIMEOUT_MS = 800 // Never stall requests waiting on remote DB

let cachedRedirects: RedirectRule[] = []
let lastRedirectsFetch = 0
let lastRedirectsError = 0
let inflightRedirectsFetch: Promise<RedirectRule[]> | null = null

async function getCachedRedirects(): Promise<RedirectRule[]> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return []

  const now = Date.now()
  if (now - lastRedirectsFetch < REDIRECT_CACHE_TTL_MS && lastRedirectsFetch > 0) {
    return cachedRedirects
  }
  if (now - lastRedirectsError < REDIRECT_ERROR_COOLDOWN_MS) {
    return cachedRedirects
  }

  if (!inflightRedirectsFetch) {
    inflightRedirectsFetch = (async () => {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/redirects?select=old_url,new_url,type`,
          {
            headers: {
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            },
            signal: AbortSignal.timeout(REDIRECT_FETCH_TIMEOUT_MS),
          }
        )
        if (res.ok) {
          const data = await res.json()
          if (Array.isArray(data)) {
            cachedRedirects = data
            lastRedirectsFetch = Date.now()
            return cachedRedirects
          }
        }
        lastRedirectsError = Date.now()
      } catch {
        lastRedirectsError = Date.now()
      } finally {
        inflightRedirectsFetch = null
      }
      return cachedRedirects
    })()
  }

  return inflightRedirectsFetch
}

export async function proxy(request: NextRequest) {
  const host = request.headers.get('host') || 'pentacloud.me'
  const isSiDomain = host.toLowerCase().includes('pentacloud.si')
  const currentDomain = isSiDomain ? 'pentacloud.si' : 'pentacloud.me'

  const url = request.nextUrl.clone()
  const isDashboard = url.pathname.startsWith('/dashboard')
  const isDashboardLogin = url.pathname.startsWith('/dashboard/login')

  // Block Dashboard access completely on pentacloud.si domain
  if (isSiDomain && isDashboard) {
    url.pathname = '/'
    return NextResponse.redirect(url)
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-current-domain', currentDomain)
  requestHeaders.set('x-current-host', host)

  // 1. Dashboard Auth Check — only invoke Supabase SSR auth on /dashboard routes
  if (isDashboard && !isDashboardLogin) {
    const hasMockAuth = request.cookies.get('dashboard_mock_auth')?.value === '1'

    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      if (!hasMockAuth) {
        url.pathname = '/dashboard/login'
        return NextResponse.redirect(url)
      }
      return NextResponse.next({ request: { headers: requestHeaders } })
    }

    let response = NextResponse.next({
      request: { headers: requestHeaders },
    })

    const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({ name, value, ...options })
          response = NextResponse.next({ request: { headers: requestHeaders } })
          response.cookies.set({ name, value, ...options })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({ name, value: '', ...options })
          response = NextResponse.next({ request: { headers: requestHeaders } })
          response.cookies.set({ name, value: '', ...options })
        },
      },
    })

    const { data: { session } } = await supabase.auth.getSession()
    if (!session && !hasMockAuth) {
      url.pathname = '/dashboard/login'
      return NextResponse.redirect(url)
    }

    return response
  }

  // 2. Public Page Redirects Check (cached in memory, fast timeout, zero auth overhead)
  if (
    !url.pathname.startsWith('/_next') &&
    !isDashboard &&
    !url.pathname.startsWith('/api')
  ) {
    const redirectRules = await getCachedRedirects()
    if (redirectRules.length > 0) {
      const match = redirectRules.find(
        (r) => r.old_url === url.pathname || r.old_url === url.pathname + '/'
      )
      if (match) {
        url.pathname = match.new_url
        return NextResponse.redirect(url, { status: match.type === 301 ? 301 : 302 })
      }
    }
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp4|woff2)$).*)',
  ],
}
