# GEO Phase 1 Technical Specification

**Status:** Phase 1 implementation specification
**Prerequisite:** [GEO and LLM-Friendly Product Requirements](./LLM-GEO-SUPPORT-SPEC.md)

## 1. Objective

Establish the technical SEO and crawlability foundation for public roaster pages without building Markdown generation or a separate GEO platform.

## 2. Canonical Domain

Use `https://thebeans.ca` as the sole public canonical domain.

Implementation tasks:

- Update Next.js metadata base URLs.
- Update robots sitemap URLs.
- Update sitemap route URLs.
- Add deployment-host redirects where supported.
- Add canonical metadata to public roaster pages.
- Remove or reduce duplicate-host references.

Add tests that assert all public HTML, sitemap entries, robots references, and metadata use the canonical domain.

## 3. Public Roaster Rendering

Public roaster detail metadata and core facts must come from server-side public data access.

The Next.js frontend must be responsible for public HTML delivery. It may use the existing Express API or a narrowly scoped server-side data service, but must not add a separate public GEO database or duplicated visibility rules.

Public rendering should use bounded server-side queries and avoid extra client requests for the core profile.

The initial HTML response should include:

- Page title.
- Meta description.
- Canonical URL.
- Roaster name.
- Public description.
- Location or online-only state.
- Website.
- Verified state.
- Public specialties and source countries.
- Related public entity links.

Do not use a client-only API request as the only source for core profile facts.

The public rendering implementation should use the existing API or a server-side service. It must not introduce duplicate public/private business logic.

## 4. Visibility

Apply public visibility checks before:

- Rendering a roaster page.
- Adding a roaster to the sitemap.
- Emitting JSON-LD.
- Listing public relationships.
- Generating future public exports.

A non-public roaster must return the appropriate not-found or redirect response.

Visibility checks must include at least:

- Verified/deprecated state.
- Existing public route behavior.
- Required public fields.
- Associated private data.

## 5. Sitemap

Update `client/src/app/sitemap.ts` to:

- Use the canonical domain.
- Include only complete public roaster pages.
- Use real `updatedAt` values.
- Exclude deprecated, deleted, private, and unverified roasters unless an archival policy explicitly allows them.
- Exclude filtered/discovery query permutations.
- Remove dummy or future `lastModified` values.
- Resolve API failures without publishing stale or fabricated entries.

## 6. Robots

Update `client/src/app/robots.ts` to:

- Reference the canonical sitemap.
- Explicitly disallow private and administrative surfaces.
- Avoid blanket blocking of public crawlers.
- Keep API routes excluded.

The repository should document separate AI crawler policy decisions rather than inventing a permissive default in robots metadata.

Phase 1 policy decisions must distinguish:

- Search-engine indexing.
- AI search and retrieval.
- AI model training.
- General-purpose automated access.

The policy, and any robots directives that implement it, must identify the crawler classes or user agents covered, the permitted public paths, and the reason for any restriction.

## 7. Metadata

Every public roaster page should expose:

- A specific title.
- A public description.
- Canonical URL.
- Open Graph title, description, type, URL, and image.
- Appropriate robots directives.
- English/French `hreflang` links only after translated routes exist.

Metadata must not include private data or unsupported attributes.

## 8. Structured Data

Add JSON-LD only after the public roaster facts are server-rendered.

Initial scope:

- `WebSite` or `Organization` for The Beans.
- `Organization` for all public roasters.
- `LocalBusiness` only for a genuine public-facing physical location.
- `PostalAddress` only for a public location with a supported location type.
- `sameAs` only for established official links.

Structured data must be generated from the same server-visible public data used by the HTML page.

## 9. Caching and Freshness

Public roaster responses must revalidate on:

- Roaster content updates.
- Verification state changes.
- Location or operating-state updates.
- Source-country and specialty updates.
- Deletion or deprecation.

The implementation must invalidate or revalidate:

- HTML page caches.
- JSON-LD.
- Sitemap entries.
- CDN responses.
- Future public discovery surfaces.

No stale public page should remain available after a record becomes private or deleted.

Prefer an explicit revalidation mechanism:

- Express mutation handlers emit a signed internal event or call a Next.js revalidation endpoint after a public record changes.
- Next.js uses route-level cache tags or explicit revalidation paths.
- Revalidation covers the roaster page, sitemap, JSON-LD, and any affected curated index.
- Relocation, source-country, specialty, people, and closure changes invalidate affected surfaces.
- Revalidation failures are retried and logged.
- The implementation must not depend on manual cache purges or client-side fetches.

Phase 1 does not require a distributed event queue or CDN-wide purge fan-out if a short-TTL cache is reliable.

Minimum Phase 1 revalidation:

- Changed roaster detail: revalidate or invalidate that route.
- Deleted, deprecated, or closed roaster: initiate public removal through the mutation/revalidation path promptly. QA should allow the configured CDN edge TTL, if any; the maximum stale window must be documented and should normally be no more than 30-60 seconds for this state change.
- Sitemap: revalidate after visibility or operation-state changes.
- JSON-LD: revalidate with the detail route when JSON-LD is implemented in Phase 2.
- Curated indexes and people surfaces: no Phase 1 dependency until they exist.
- CDN: use short-TTL caching plus tags/purge support where available; add a distributed purge path only if stale-data evidence warrants it.

Performance requirements:

- Avoid repeated database queries for the same public entity or relationship.
- Use bounded queries for related entities.
- Cache public server-rendered output and public API responses where safe.
- Revalidate after visibility, verification, location, source-country, specialty, and closure changes.
- Preserve or improve the existing mobile initial-load experience.
- Target an initial public profile response under 1 second at the 95th percentile for normal cached availability.
- Avoid increasing public mobile LCP beyond the existing baseline; investigate and resolve regressions above 2.5 seconds.
- Do not block core profile HTML on optional recommendations, analytics, images, or social embeds.

## 10. Internationalization

Do not implement locale-prefixed routes until actual translations exist.

Before enabling French public URLs:

- Define canonical `/en` and `/fr` route conventions.
- Translate the page title and description.
- Translate visible public labels and content.
- Add `hreflang` entries.
- Add locale-language metadata.
- Add tests preventing English-only URLs from being presented as translated pages.

## 11. Phase 1 Acceptance Tests

| ID | Test |
|---|---|
| P1-01 | Canonical host is consistent across HTML, sitemap, robots, and metadata. |
| P1-02 | Public roaster names and descriptions exist in initial HTML. |
| P1-03 | Public roaster locations, websites, specialties, and source countries are visible without JavaScript. |
| P1-04 | Private, deprecated, and deleted roasters are absent or return appropriate responses; unverified roasters are excluded from normal discovery and sitemap by default unless explicitly approved with a visible Unverified label. |
| P1-05 | Sitemap entries resolve and contain only public entities. |
| P1-06 | No sitemap entry is stale, deleted, private, or duplicated by a deployment hostname. |
| P1-07 | Visibility changes remove or update public cache outputs. |
| P1-08 | English and French variants exist only when meaningful translations are available. |
| P1-09 | Public data access does not expose private fields or internal headers. |
| P1-10 | The crawler policy decision is documented before public crawl optimization begins. |
| P1-11 | Initial HTML and public profile responses meet the established mobile performance baseline. |
| P1-12 | High-ambiguity attributes are labelled when their verification or source status matters publicly. |
| P1-13 | Public source context does not imply independent verification where none exists. |
| P1-14 | A genuine public location is distinguished from a warehouse, office, mailing address, or online-only operation. |
| P1-15 | Detail and sitemap revalidation is triggered by server-side mutation and visibility events. |
| P1-16 | Public mobile profile rendering meets the documented response and LCP targets. |

## 12. Phase 2 Structured Data Tests

The following tests are non-blocking for Phase 1 sign-off and apply when JSON-LD ships in Phase 2:

| ID | Test |
|---|---|
| P2-01 | JSON-LD validates and matches visible HTML. |
| P2-02 | Online-only roasters do not receive physical `LocalBusiness` location data. |
| P2-03 | Official social links are included as `sameAs` only when ownership is established. |
