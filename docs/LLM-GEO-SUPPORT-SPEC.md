# The Beans - GEO and LLM-Friendly Product Requirements

**Status:** Approved product requirements baseline - Phase 1 pending implementation
**Owner:** Product / Engineering
**Scope:** Public coffee-roaster discovery
**Related implementation document:** [GEO Phase 1 Technical Specification](./GEO-PHASE-1-TECHNICAL-SPEC.md)

## 1. Purpose

Make The Beans an accurate, authoritative, crawlable source of independently maintained coffee-roaster information that search engines and AI systems can understand and cite.

**GEO (Generative Engine Optimization)** means helping AI-powered search engines and assistants discover, understand, trust, and reference useful factual content.

GEO is an extension of traditional SEO:

- **SEO** improves discovery, indexing, and ranking in search results.
- **GEO** improves whether factual information is selected and referenced in AI-generated answers.
- **LLM-friendly content** makes information clear enough for accurate extraction and comparison.

GEO does not guarantee inclusion in AI answers. No special metadata or hidden prompt text should be used to attempt to influence retrieval or citations.

The strongest long-term asset is the quality and breadth of The Beans' independently maintained roaster database. Individual roaster websites cannot easily provide a consistent view across a region or country.

## 2. Product Principles

1. HTML is the authoritative public representation.
2. Technical SEO comes first: canonical URLs, sitemap, robots policy, metadata, server-rendered HTML, and crawlable relationships.
3. Structured data describes the visible page and must contain only supportable facts.
4. Public content is based on verified or clearly attributed data.
5. Attribute values are consistent, controlled, and comparable.
6. Public pages serve real discovery purposes, not fabricated SEO traffic.
7. English and French are implemented as real language variants, not duplicate untranslated pages.
8. The system distinguishes current facts from historical relationships.
9. The Beans explains how its database is maintained and how readers can correct it.
10. Markdown and `llms.txt` are optional accessibility/discovery features, not substitutes for SEO and high-quality HTML.
11. On-site facts are supported by an external entity graph and corroboration where available.

## 3. MVP Scope

The MVP applies to public roaster profiles and the public information needed to describe them.

Included:

- The canonical public roaster detail route.
- Public roaster name, description, location, website, and verified state.
- Public specialties and source countries.
- Publicly relevant operations such as online-only status.
- Public About and correction policy.
- English and French URL conventions once meaningful translations exist.
- Sitemap, robots, canonical metadata, and conservative structured data.
- Existing public people/bean relationships may remain visible only if already complete and not made an MVP dependency.

Deferred or optional:

- Individual Markdown mirrors for every entity.
- Comprehensive `/llms-full.txt`.
- Shared Markdown and plain-text generation infrastructure.
- Bean, person, resource, or news support in the first implementation phase.
- Historical relationship editing and reporting.
- Ongoing automated AI-citation measurement.

### 3.1 Phase Scope

Phase 1 requirements apply only to currently operating or archived public roaster detail pages, basic roaster metadata, sitemap/robots/canonical behavior, and roaster-derived cache invalidation.

People, historical relationship timelines, and editorial curated indexes are later-phase features. Their cache, relationship, and structured-data requirements must not delay Phase 1 roaster pages.

JSON-LD is part of Phase 2. Revalidation of people and curated indexes applies only after those surfaces exist.

## 4. Priority Discovery Questions

The roaster database should support factually grounded answers to questions such as:

- Which coffee roasters in Ontario sell espresso beans?
- Which Canadian roasters offer decaffeinated or single-origin coffee?
- Which roasters source coffee from Guatemala or Colombia?
- Which independent roasters offer subscriptions?
- Which roasters have physical locations in southwestern Ontario?
- Which public people have worked with multiple roasters?

These attributes must not be inferred from marketing copy or a product page unless the underlying fact is recorded and sourced.

Regional and attribute-based answers must not depend on faceted search URLs alone.

Where existing roaster pages cannot answer a comparative or regional question clearly, The Beans may publish a small number of editorially curated indexes. These indexes must:

- Name the region or category.
- Explain the inclusion and verification methodology.
- Cite the underlying roaster pages.
- Use real editorial context, not only a generated list.
- State the data snapshot date.
- Update or remove entries when evidence changes.

## 5. Data Quality and Provenance

Data quality is a product requirement, not a representation requirement.

Ambiguous attributes must be defined before publication:

| Attribute | Required distinction |
|---|---|
| Espresso | Espresso-specific beans, beans suitable for espresso, or no supported distinction |
| Organic | Certified organic, organically produced, or simply not certified |
| Decaf | Available decaffeinated products, product availability, or unknown |
| Subscription | Current recurring subscription service or historical offering |
| Address | Roasting facility, public retail location, office, or mailing address |
| Founder | Founded, co-founded, or current/former role |
| Source country | Direct sourcing claim, catalog listing, or unverified contribution |
| Operating state | Operating, closed, unknown, or temporarily unavailable |

The data model should support provenance for important public attributes:

| Property | Purpose |
|---|---|
| Value | The published factual value |
| Source | URL or supporting record |
| Source type | Official website, social profile, direct confirmation, public filing, or editorial source |
| Verification status | Verified, self-reported, or unverified |
| Last checked | Date the source was reviewed |
| Last updated | Date the database value changed |
| Verification notes | Scope, uncertainty, or qualification |

The model should distinguish record updates from verification updates. Changing a database row must not imply that an underlying fact was recently checked.

### 5.0 Provenance Tracking vs. Public Rendering

The following information must be supported by the database or public-data contract:

- Value.
- Source type.
- Verification status.
- Last checked date.
- Last updated date.
- Source URL or internal record reference where retained.
- Short verification or scope notes.

The public UI is not required to render every property as a separate badge or audit trail. Public rendering should use plain-language attribution for high-ambiguity or high-trust claims, including:

- Operating or closure status.
- Physical versus online operation.
- Sourcing-country claims.
- Organic, decaf, subscription, and espresso attributes.
- Self-reported versus independently verified claims.

Lower-risk fields may retain provenance internally unless they later become materially ambiguous or disputed.

### 5.1 Entity and Attribute Verification

Verification status must be maintained at two levels:

**Entity status**

| Status | Meaning |
|---|---|
| Verified | The business exists and sufficient public operating information has been independently confirmed |
| Self-reported | The entity or a representative supplied information, but The Beans has not independently confirmed the listing |
| Unverified | A listing exists but its adequacy or evidence has not been confirmed |
| Deprecated | The listing is intentionally excluded from normal discovery |

A verified entity does not automatically verify every claim on its profile.

**Attribute status**

| Status | Meaning |
|---|---|
| Verified | The specific claim is supported by acceptable evidence |
| Self-reported | The specific claim is supplied by the roaster or a representative |
| Unverified | The claim is present but lacks adequate confirmation |
| Unknown | No supported value is available |

Publication rules:

- Publishing a roaster is not contingent on every attribute being independently verified.
- Clearly labelled self-reported attributes may participate in appropriately qualified discovery.
- Unknown or unsupported attributes must be omitted from structured public comparisons.
- Unverified attributes must not be described as independently confirmed.
- Deprecated roasters are excluded from normal discovery unless a future explicit archival policy is approved.
- Phase 1 roasters with entity status `Unverified` are not included in normal public discovery or the sitemap by default.
- An unverified roaster may be published only as an explicit pilot or approved exception. In that case, it must show a prominent "Unverified" label and must not imply independently confirmed operating, location, sourcing, or offering claims.
- Unverified publication decisions are entity-level; attribute-level verification remains independent.

### 5.2 Public Source Attribution

The public interface should expose enough source context for important claims.

Recommended public labels include:

- "From the roaster" for official roaster-provided information.
- "Direct confirmation" for a reviewed confirmation from a representative.
- "From a product listing" for catalog-derived information.
- "Independent source" for corroboration from another public source.
- "Not independently verified" for claims with insufficient evidence.

Every public source URL does not need to be displayed. The page must not imply independent verification where only a direct or self-reported claim exists.

## 6. Public Entity Requirements

### 6.1 Roaster

An indexable roaster page should contain:

- Public business name.
- A factual, distinctive description.
- Canonical URL.
- City, province/state, country, and public location type where known.
- Website.
- Verified operating status.
- Public specialties.
- Public source countries.
- Publicly documented offerings.
- Public people associations.
- Public beans/catalog entries when sufficiently complete.
- Correct update and verification timestamps.

An address must not be presented as a public physical location unless its location type is supported.

An online-only roaster must not receive physical `LocalBusiness` structured data solely as a result of being in the roaster directory.

For each public claim, the interface or underlying public-data contract should preserve:

- Attribute value.
- Verification status.
- Source type.
- Source URL or record identifier where appropriate.
- Last checked date.
- Human-readable qualification when source or scope is limited.

The profile may summarize source context in plain language instead of exposing every internal database source URL.

### 6.2 Person

People profiles are a later expansion. When implemented, public associations must include relationship type and time period where available:

- Founder or co-founder.
- Current employee.
- Former employee.
- Independent coffee professional.
- Contributor.
- Producer or farmer.

No permanent relationship should be implied. Private contact information and personal account links must not be published without an explicit public purpose.

### 6.3 Bean

Bean pages require future work and must not be based on incomplete catalog records.

Required public facts include name, associated roaster, supported origin, process, roast level, tasting notes, availability, price, and weight only when current and sourced.

### 6.4 Resources, News, and Articles

Resources and news are deferred unless they already meet public quality and rights requirements.

Original articles may use `Article` or `NewsArticle`, but only when the page actually contains original editorial content.

## 7. Entity Relationships

The Beans should expose relationships consistently and visibly:

- Roaster to location.
- Roaster to specialties.
- Roaster to source countries.
- Roaster to people and relationship roles.
- Roaster to beans.
- Roaster to resources.
- Person to roasters and relationship periods.
- Article to roasters and people.

Internal links should help users and crawlers understand the relationship without duplicating the full entity record on many pages.

The database should eventually preserve historical relationships rather than overwrite them.

### 7.2 External Entity Authority

The Beans should maintain and expose authoritative external links for public roasters and people:

- Official website.
- Established official social profiles.
- Official retail or location listings.
- Public local, regional, or trade-directory records.
- Dated third-party corroboration where useful.

Official domains and profiles must be associated only after ownership is supported. External corroboration should improve confidence but must not silently override a contradictory direct roaster confirmation.

Concrete `sameAs` rules:

- Link to the roaster's official domain.
- Link to an official social handle only when the handle is linked from the official domain or independently confirmed.
- Do not add directory listings, forum accounts, or unverified fan pages as `sameAs`.
- Record a directory or editorial mention as external corroboration, not as an identity claim.
- External corroboration is an optional confidence boost for an existing listing, not a mandatory blocker for publication.

Authority work should remain factual and non-promotional:

- Do not buy or manufacture citations for ranking purposes.
- Do not publish promotional claims as independent editorial conclusions.
- Prefer official roaster sources for current operations.
- Prefer independent primary sources for closure, ownership, address, and operating-status claims.
- Link to external sources rather than copying long third-party descriptions.

### 7.1 Closed and Historical Roasters

The following states must be handled explicitly:

- Operating.
- Temporarily closed.
- Permanently closed.
- Ownership changed.
- Relocated.
- Merged or acquired.
- Rebranded.
- Deprecated or excluded.

For archived listings:

- Do not present a closed roaster as currently operating.
- Preserve the public closure date or other documented historical facts.
- Preserve former people, sourcing, offering, and ownership relationships without presenting them as current.
- Display a clear historical or archived status.
- Only include archived listings in the sitemap when the archival page provides useful, complete historical information.

## 8. About, Authority, and Editorial Independence

The public About page should explain:

- What The Beans does.
- Who the intended audience is.
- Geographic and roaster coverage.
- Inclusion criteria.
- How listings are collected.
- What "verified" means.
- How verification and recency are represented.
- How records are corrected.
- How sponsored or commercial relationships, if any, are handled.
- Whether listings are editorially independent.
- How roasters or readers can submit corrections.

The page should link to a correction mechanism and make clear that the database can contain self-reported or unverified values.

## 9. Canonicalization and HTML

`https://thebeans.ca` is the canonical public domain.

Deployment hostnames must redirect to the canonical domain. The following must use the canonical hostname consistently:

- HTML canonical tags.
- Sitemap entries.
- `robots.txt` sitemap reference.
- Open Graph URLs.
- JSON-LD URLs.
- `hreflang` URLs.
- Public LLM indexes and optional mirrors.

Public roaster routes must expose meaningful server-rendered HTML in the initial response:

- Name.
- Description or a truthful data-quality fallback.
- Location and operating mode.
- Website.
- Source countries and specialties.
- Verification and update status.
- Internal links to related public entities.

### 9.1 Server-Side Architecture

The Next.js frontend is responsible for delivering the public HTML.

The existing Express API and PostgreSQL database remain the source of underlying roaster data. Next.js server components or server-side route handlers should retrieve only the public fields required for the page.

Before implementation:

- Prefer server-side calls to existing public API endpoints over new public proxy endpoints.
- Do not build a parallel public database or a separate public API solely for search engines.
- Avoid client effects that repeat public roaster data requests after initial HTML delivery.
- Centralize public visibility and field allowlist checks.
- Reuse the same public DTO or server service for HTML, metadata, sitemap entries, and structured data.

This architecture minimizes duplicate frontend-to-backend traffic and prevents GEO representations from creating divergent business rules.

### 9.2 Performance Requirements

GEO improvements must not materially degrade ordinary mobile use.

- Initial public profile HTML should respond promptly and avoid slow API waterfalls.
- Public profile rendering should not require unnecessary public API round trips.
- Repeated database queries for the same related entity should be eliminated.
- Public page and API responses should use appropriate cache and revalidation settings.
- Related entities should be loaded with bounded queries.
- Large unverified datasets must not be serialized into public HTML or metadata.
- Core profile content should remain available within the initial HTML response.

A crawler must not need to execute JavaScript or call a private API before discovering the core profile.

## 10. Structured Data

JSON-LD is optional if it duplicates already clear HTML, but when present it must be conservative and visible-content-aligned.

| Entity | Schema.org guidance |
|---|---|
| The Beans | `Organization` or `WebSite` |
| Roaster | `Organization`; `LocalBusiness` only for a genuine public-facing physical business location |
| Bean | `Product` for an actual public product page |
| Person | `Person` for a public profile |
| Resource | `CreativeWork` or an appropriate subtype |
| Article | `Article` or `NewsArticle` for original editorial content |
| Review | `Review` only when authorship and moderation are clear |

Use `PostalAddress` only for an address that is intended to represent the relevant public location.

Use `sameAs` links to connect official websites and social profiles only when ownership is established.

### 10.1 Physical Location Definition

`LocalBusiness` is appropriate only when all applicable evidence supports a genuine public-facing location:

- The address is a real customer-accessible location.
- Public hours or appointment/access information are available.
- The location is not merely an office, warehouse, mailing address, or non-public roastery.
- Pickup and tasting-room arrangements are clearly distinguished from retail opening hours.
- Online shipping does not, by itself, make a roaster a `LocalBusiness`.

`LocalBusiness` is a subtype of `Organization`. JSON-LD should include one primary organization entity and may subtype that entity as `LocalBusiness` where the physical-location rules are met. Do not emit both as unrelated competing entities unless the page represents two genuinely distinct establishments.

Do not fabricate:

- Aggregate ratings.
- Opening hours.
- Price ranges.
- Founding dates.
- Countries of origin.
- Offer catalogs.
- Sustainability, organic, or ethical claims.
- Sponsor or endorsement relationships.

Structured data complements public HTML. It does not become a second or hidden content system.

## 11. Internationalization

Separate language-specific URLs are preferred for discoverability.

Before creating `/en` or `/fr` routes:

- The page must contain meaningful translated content.
- Titles, descriptions, and public attribute labels must be translated.
- Stable entity IDs must remain language-neutral.
- `hreflang` entries must link the real equivalents.
- Untranslated pages must clearly indicate fallback language or remain unavailable rather than receiving a misleading translation URL.

Coordinates, ISO country codes, and database IDs remain language-neutral.

## 12. Search and Thin Pages

The existing discover/search routes and future location or specialty pages must not create low-quality URL permutations.

An indexable landing page should contain:

- A clear subject and unique description.
- Enough verified entities to make the page useful.
- Stable indexable criteria.
- Internal links to representative roaster profiles.
- Appropriate canonical and pagination behavior.

Do not create pages merely to match:

- Every country/specialty combination.
- Every city in a database.
- Every search query.
- Every combination of espresso, decaf, organic, and subscription values.

Do not generate descriptions or FAQ text solely to increase indexed page count.

### 12.1 Curated Index vs. Thin Facet

An index is approved for publication only when it contains:

- An editorially meaningful subject and unique public purpose.
- A defined inclusion and verification method.
- At least a small set of useful, complete entity profiles.
- Genuine editorial context or analysis.
- A visible snapshot or update date.
- Stable canonical and crawl behavior.
- A clear distinction between verified and self-reported entries.

A page is a prohibited thin facet when its content is generated only by combining filters, contains no additional useful context, duplicates discover/search output, or repeats profiles without editorial value.

## 13. Crawl and Crawler Policy

Public roaster and editorial content should be crawlable.

The crawler policy decision belongs in Phase 1, even if implementation or automation is added later.

Publish a deliberate crawler policy because crawler categories differ:

- Search-engine indexing crawlers.
- AI search and retrieval crawlers.
- AI model-training crawlers.
- General-purpose automated crawlers.

The policy will identify:

- Which public paths are permitted.
- Whether model-training crawlers are permitted.
- Whether AI search/retrieval crawlers are permitted.
- Crawl and rate limits.
- Contact information for crawler operators.
- The reason for any block.

The default must not be an implicit blanket permission. Search indexing and model training are separate product decisions.

### 13.1 Operating Crawler Matrix

The policy should maintain an explicit matrix for major crawler classes:

| Class | Default treatment | Permitted surface | Rationale |
|---|---|---|---|
| Search indexing | Allow | Public HTML, sitemap, public assets | Establish discoverability and normal rankings |
| AI search/retrieval | Allow only when intentionally approved | Public HTML and stable public indexes | Support accurate AI search referrals |
| AI model training | Separate product decision | Document per provider or deny | Content use for training is not equivalent to retrieval |
| General automation | Rate-limited | Public pages only | Prevent abuse without blocking useful crawlers |

The matrix must be implemented consistently at all edge and application layers:

- `robots.txt`.
- Next.js responses.
- Hosting and CDN bot rules.
- WAF and Cloudflare rules.
- Rate limiting.

An edge rule must not accidentally block AI retrieval despite permitting it in `robots.txt`.

## 14. LLM-Friendly Surfaces

The first priority is HTML. Optional AI discovery surfaces may be added only after the HTML system is established.

### 14.1 `llms.txt`

A small root `/llms.txt` is inexpensive and useful. It may contain:

- A concise description of The Beans.
- The canonical domain.
- Links to public About, Discover, and roaster index pages.
- The public correction policy.
- Link limitations and content freshness.

It must remain curated and small. It is not a sitemap substitute or a guarantee of AI citation.

### 14.2 Markdown

Markdown representations are optional and should not be built for every entity in the first phase.

If implemented:

- Generate Markdown from the same public data service used for server-rendered HTML.
- Preserve a single source of truth for public entity data and visibility rules.
- Link back to the canonical HTML URL.
- Include only the fields already represented on the public page.
- Exclude private, deprecated, unverified, or administrative fields.
- Do not introduce a second business-rule or data-access layer.

Individual roaster Markdown is the only Markdown entity candidate for a possible later pilot.

### 14.3 Full Dataset

Comprehensive `/llms-full.txt` is deferred. It should not be considered until public HTML, structured data, provenance, and data quality are operating reliably.

## 15. Visibility and Privacy

Public exports must use server-side visibility rules.

A roaster or associated fact is public only when:

- The entity is operating or intentionally preserved as an accurate archive.
- The entity is not private, draft, or excluded.
- Required public fields are present.
- Publication is permitted by the public data policy.
- Sensitive, private, or unverified fields are excluded.

User comments, private contact details, account links, and internal audit data must not appear in public exports.

Visibility changes must invalidate all public representations:

- HTML.
- Metadata and JSON-LD.
- Sitemap entries.
- `llms.txt` and optional indexes.
- Optional Markdown representations.
- Caches and CDN responses.

### 15.1 Revalidation Mechanism

The implementation should prefer explicit, auditable revalidation over broad cache purges:

- Express or Prisma mutation handlers emit a cache-revalidation event after a public record or visibility state changes.
- Next.js exposes an authenticated revalidation endpoint or equivalent cache-tag mechanism.
- A changed roaster invalidates its detail route, JSON-LD representation, sitemap, and related curated indexes.
- Country, specialty, people, and source-country changes invalidate affected index and comparison surfaces.
- Deleted or deprecated records invalidate both HTML and all public indexes.
- Revalidation failures are logged and retried; stale public data must not remain visible indefinitely.

Implementation may use webhooks, internal messages, or Next.js cache tags, but must not depend on manual CDN purges or page-specific client requests.

Phase 1 scope:

- Revalidate a changed roaster detail page.
- Revalidate the sitemap and JSON-LD once JSON-LD ships.
- Revalidate deleted/deprecated/closed visibility promptly. Any CDN stale window must be bounded and documented; a 30-60 second edge TTL is acceptable only if mutation/revalidation is logged and the public state is removed promptly at the origin.
- Use short-TTL CDN caching and/or cache tags unless a proven purge mechanism already exists.
- Verify detail and sitemap surfaces before adding index or CDN-wide event fan-out.

People relationships and curated indexes are invalidated only after those surfaces are implemented.

## 16. Measurement

Technical health and actual discovery outcomes must be measured separately.

| Technical health | Discovery outcome |
|---|---|
| Sitemap coverage | Organic search visitors |
| Crawl access | Search and AI-mediated referrals |
| Canonical consistency | Roaster profile visits |
| Structured-data validity | Qualified discovery traffic |
| English/French completeness | Search visibility in both languages |
| Freshness and stale-record count | Correction submissions |
| Error and 404 rate | Accurate AI mentions and citations |

A small representative-query test set should be established and rerun periodically:

- Best independent coffee roasters in Ontario.
- Canadian coffee roasters offering espresso subscriptions.
- Coffee roasters sourcing from Guatemala.
- Independent roasters in southwestern Ontario.
- Coffee professionals associated with more than one Canadian roaster.

Record date, platform, query, whether The Beans appears, result URL, and whether the answer is accurate. These are directional tests, not statistically reliable ranking measurements.

Do not claim a GEO KPI unless the source and methodology are identifiable.

### 16.1 Outcome Tracking

Where available, pair prompt spot checks with:

- Google Search Console indexing, query, and page-position reports.
- Organic search visitors and landing pages.
- AI and conventional referral segments, including referrer parameters and UTM campaigns where distinguishable.
- Roaster detail and curated-index visits.
- Correction and source-submission rates.
- User search-to-profile journey completion.
- Errors and stale-data reports.

Manual AI-query tests should be stored as dated qualitative records containing platform, exact query, result URL, citation status, factual accuracy, and reviewer notes. They must not be presented as a statistically reliable ranking trend.

## 17. Implementation Phases

### Phase 1 - Technical foundation

Highest priority:

- Resolve canonical domain inconsistencies.
- Fix sitemap and robots policy.
- Serve meaningful public roaster HTML in the initial response.
- Verify and standardize metadata and canonical tags.
- Establish server-side public/private visibility rules.
- Validate existing roaster records before expanding indexed pages.
- Decide and publish the crawler policy for search indexing, AI search/retrieval, model training, and general automation.
- Establish the public attribute verification model and source labels.
- Establish initial performance and caching baselines for public roaster pages.
- Keep provenance and UI polish from blocking technical SEO, canonicalization, sitemap, robots, and SSR delivery fixes.

### Phase 2 - Structured public information

- Implement conservative JSON-LD.
- Standardize public roaster attributes.
- Establish provenance and verification fields.
- Improve entity relationships.
- Implement English/French URL conventions.
- Add the public About and correction policy.

### Phase 3 - AI discovery

- Create a concise `llms.txt`.
- Operate according to the Phase 1 crawler policy.
- Consider a roaster Markdown pilot.
- Test representative search and AI queries.
- Review crawl access and search referrals.

### Phase 4 - Expansion

- Extend to beans, people, and resources only after roaster data quality is stable.
- Introduce historical relationships.
- Add original news or article support where it adds useful, rights-cleared content.
- Reassess optional full-text or Markdown datasets.
- Establish ongoing provenance and freshness reviews.

## 18. Acceptance Outcomes

The MVP release gate is complete when the following outcomes are met:

| ID | Outcome | Primary technical coverage |
|---|---|---|
| GO-01 | Public roaster pages contain core facts in initial HTML | P1-02, P1-03 |
| GO-02 | Canonical URLs use `https://thebeans.ca` consistently | P1-01 |
| GO-03 | Sitemap entries represent real public pages | P1-05, P1-06 |
| GO-04 | JSON-LD describes the visible page and excludes unsupported claims | P2-01, P2-02 |
| GO-05 | Public/private visibility is enforced server-side | P1-04, P1-07 |
| GO-06 | Important roaster attributes have publication or provenance status | P1-12, P1-13 |
| GO-07 | Public copy does not infer unverified sourcing, subscription, organic, or espresso facts | P1-12, P1-13 |
| GO-08 | English and French URLs contain meaningful translated equivalents | P1-08 |
| GO-09 | The About page explains methodology, verification, independence, and correction | Product content review |
| GO-10 | The crawler policy is explicit and deliberate | P1-10 |
| GO-11 | A visibility change removes or updates HTML, metadata, sitemap, and caches | P1-07, P1-15 |
| GO-12 | Representative discovery queries can be tested with accurate result records | Measurement process |
| GO-13 | No Markdown or llms artifact is treated as the source of truth | Product review |
| GO-14 | Public source context distinguishes independent verification, direct confirmation, and self-reported claims | P1-12, P1-13 |
| GO-15 | Closed, relocated, or rebranded roasters are not presented with current facts that have become historical | P1-04, P1-15 |
| GO-16 | Public profile response times and mobile rendering meet the performance baseline | P1-11, P1-16 |

## 19. Non-Goals

- SEO content farming.
- Automatic location or FAQ page expansion.
- Generated roaster descriptions intended only to increase crawl volume.
- Inferred sustainability, ethical, organic, or sourcing claims.
- Incomplete people profiles.
- Thin location or specialty pages.
- Hidden prompt or citation directives.
- A second data store for GEO representations.
- Any guarantee of AI citation or ranking.
