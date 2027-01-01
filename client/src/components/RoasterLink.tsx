'use client'

import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { trackAnalytics } from '@/lib/analytics'

export type RoasterClickTarget = 'website' | 'phone' | 'email' | 'directions' | 'social'

interface RoasterLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  roasterId: string | number
  clickTarget: RoasterClickTarget
  source: 'card' | 'detail'
}

// A link that leads to the roaster. Records the click so we can tell whether
// a visit was useful. Admin clicks are left out, as with page views.
export function RoasterLink({ roasterId, clickTarget, source, onClick, onAuxClick, children, ...props }: RoasterLinkProps) {
  const { user } = useAuth()

  const record = () => {
    if (user?.role === 'admin') return
    trackAnalytics('roaster_click', { path: `/roasters/${roasterId}`, target: clickTarget, source })
  }

  return (
    <a
      {...props}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        record()
        onClick?.(event)
      }}
      onAuxClick={(event: MouseEvent<HTMLAnchorElement>) => {
        // Middle click opens a new tab without firing onClick
        if (event.button === 1) record()
        onAuxClick?.(event)
      }}
    >
      {children}
    </a>
  )
}
