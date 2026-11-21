const getFrontendUrl = () =>
  (process.env.FRONTEND_URL || process.env.NEXT_PUBLIC_SITE_URL || 'https://thebeans.ca')
    .replace(/\/+$/, '')

export async function revalidatePublicRoaster(id: string): Promise<void> {
  const secret = process.env.REVALIDATION_SECRET
  if (!secret) {
    return
  }

  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 3000)

    await fetch(`${getFrontendUrl()}/api/revalidate`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-revalidation-secret': secret,
      },
      body: JSON.stringify({
        paths: [`/roasters/${encodeURIComponent(id)}`, '/sitemap.xml'],
      }),
      signal: controller.signal,
    }).finally(() => clearTimeout(timeout))
  } catch (error) {
    console.error('Failed to revalidate public roaster surfaces:', error)
  }
}

