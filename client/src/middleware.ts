import { NextRequest, NextResponse } from 'next/server'
import { logRequestDiagnostic } from './server/requestDiagnostics'

export async function middleware(request: NextRequest) {
  if (process.env.REQUEST_DIAGNOSTICS === 'true') {
    try {
      await logRequestDiagnostic(request, {
        REQUEST_DIAGNOSTICS: process.env.REQUEST_DIAGNOSTICS,
        REQUEST_DIAGNOSTIC_SECRET: process.env.REQUEST_DIAGNOSTIC_SECRET,
      })
    } catch {
      // Diagnostic failures must not disrupt requests or expose request/error details.
      console.error(JSON.stringify({
        type: 'request_diagnostic_error',
        timestamp: new Date().toISOString(),
        message: 'Unable to generate request diagnostic',
      }))
    }
  }
  const hostname = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '')
    .split(',')[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, '')

  const isLocalHost = !hostname
    || hostname === 'localhost'
    || hostname === '127.0.0.1'
    || hostname === '0.0.0.0'

  if (!isLocalHost && hostname !== 'thebeans.ca') {
    const redirectUrl = new URL(request.nextUrl.pathname + request.nextUrl.search, 'https://thebeans.ca')
    return NextResponse.redirect(redirectUrl, 308)
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/:path*',
}
