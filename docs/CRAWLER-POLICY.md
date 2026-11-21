# Crawler Policy

**Canonical origin:** `https://thebeans.ca`

## Search indexing

Search-engine indexing crawlers may access public pages, the sitemap, and public static assets.

Private routes, administrative routes, settings, profiles, and API routes are excluded.

## AI search and retrieval

AI search and retrieval crawlers may access public roaster pages and the canonical sitemap unless a provider-specific block is added for abuse or privacy reasons.

AI retrieval is not granted access to private APIs or administrative surfaces.

## AI model training

Model-training crawler access is not inferred from robots.txt alone. It requires a separate product decision for each crawler class or provider.

No blanket permission is granted to model-training crawlers.

## General automation

General-purpose automated crawlers must honor robots.txt and are subject to hosting, CDN, WAF, and rate-limit controls.

## Hosting and edge enforcement

CDN/WAF rules must not block approved search or AI retrieval crawlers while permitting a search or retrieval policy.

Any block should be intentional, documented, and limited to the minimum required surface.

For policy changes or crawler abuse reports, contact `support@thebeans.ca`.
