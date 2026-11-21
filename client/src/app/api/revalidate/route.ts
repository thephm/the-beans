import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATION_SECRET
  if (!secret || request.headers.get('x-revalidation-secret') !== secret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json().catch(() => null) as { paths?: unknown } | null
  if (!body || !Array.isArray(body.paths)) {
    return NextResponse.json({ error: 'paths must be an array' }, { status: 400 })
  }

  const allowedPaths = body.paths
    .filter((path): path is string => typeof path === 'string')
    .filter((path) => path.startsWith('/roasters/') || path === '/sitemap.xml')
    .slice(0, 100)

  if (allowedPaths.length === 0) {
    return NextResponse.json({ error: 'No allowed paths supplied' }, { status: 400 })
  }

  allowedPaths.forEach((path) => revalidatePath(path))
  return NextResponse.json({ revalidated: allowedPaths })
}
