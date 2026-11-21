const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

const checks = [];
function check(name, condition, detail) {
  if (!condition) throw new Error(`${name}: ${detail}`);
  checks.push(name);
}

const layout = read('src/app/layout.tsx');
const robots = read('src/app/robots.ts');
const sitemap = read('src/app/sitemap.ts');
const middleware = read('src/middleware.ts');
const roasterPage = read('src/app/roasters/[id]/page.tsx');
const roasterDetail = read('src/components/RoasterDetail.tsx');
const revalidateRoute = read('src/app/api/revalidate/route.ts');

check('P1-01 canonical layout', layout.includes('CANONICAL_SITE_URL'), 'layout metadata base is not canonical');
check('P1-01 canonical robots', robots.includes('CANONICAL_SITEMAP_URL'), 'robots sitemap is not canonical');
check('P1-01 canonical sitemap', sitemap.includes('CANONICAL_SITE_URL'), 'sitemap origin is not canonical');
check('P1-01 host redirect', middleware.includes('thebeans.ca'), 'non-canonical hosts are not redirected');

check('P1-02 SSR detail metadata', roasterPage.includes('initialRoaster={roaster}') && roasterPage.includes('RoasterDetail'), 'roaster detail does not receive SSR payload');
check('P1-02 detail initial state', roasterDetail.includes('initialRoaster'), 'RoasterDetail has no initial SSR state');
check('P1-03 canonical fields', roasterDetail.includes('initialRoaster') && roasterPage.includes('generateMetadata'), 'core public fields are not part of the SSR page contract');

check('P1-05 sitemap visibility query', sitemap.includes('verified=true') && sitemap.includes('deprecated=false'), 'sitemap does not exclude unverified/deprecated roasters');
check('P1-06 no dummy sitemap dates', !sitemap.includes('lastModified: new Date()'), 'sitemap contains dummy future/current dates');
check('P1-10 robots crawler access', robots.includes('/api/') && robots.includes('/admin/') && robots.includes('CANONICAL_SITEMAP_URL'), 'robots private routes or canonical sitemap are incomplete');

check('P1-15 revalidation route', revalidateRoute.includes('revalidatePath') && revalidateRoute.includes('REVALIDATION_SECRET'), 'authenticated revalidation route is missing');
check('P1-16 no hreflang enabled', !roasterPage.includes('hreflang'), 'locale-prefixed hreflang work is prematurely enabled');

console.log(`Phase 1 GEO source checks passed (${checks.length} checks).`);
