import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
require("next/dist/server/node-environment");
const cache = new Map();

// Load the actual TypeScript configuration and proxy without generating files.
function loadTs(filename) {
  if (cache.has(filename)) return cache.get(filename).exports;
  const loadedModule = { exports: {} };
  cache.set(filename, loadedModule);
  const code = ts.transpileModule(readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const localRequire = (specifier) => specifier.startsWith(".")
    ? loadTs(resolve(dirname(filename), `${specifier}.ts`))
    : require(specifier);
  new Function("require", "module", "exports", code)(localRequire, loadedModule, loadedModule.exports);
  return loadedModule.exports;
}

const nextConfig = loadTs(resolve(root, "next.config.ts")).default;
const { routeAliases } = loadTs(resolve(root, "route-aliases.ts"));
const { proxy, config } = loadTs(resolve(root, "proxy.ts"));
const { NextRequest } = require("next/server");
const {
  unstable_getResponseFromNextConfig,
  unstable_doesMiddlewareMatch: unstable_doesProxyMatch,
  getRedirectUrl,
  getRewrittenUrl,
} = require("next/experimental/testing/server");
const origin = "https://www.capyngen.com";
const careers = loadTs(resolve(root, "app/careers/_careers/careerRoutes.js"));
const countries = "india canada usa argentina brazil chile colombia ecuador mexico peru uruguay australia singapore japan uk germany france uae south-africa".split(" ");
assert.deepEqual(careers.CAREER_COUNTRIES.map(careers.countryToSlug), countries);
for (const country of countries) {
  assert.equal(careers.careerRoutes.country(country), `/careers/${country}`);
  assert.equal(careers.careerRoutes.jobs(country), `/careers/${country}/jobs`);
  assert.equal(careers.careerRoutes.jobDetail(country, "existing-job-id"), `/careers/${country}/jobs/existing-job-id`);
  assert.equal(careers.careerRoutes.jobApply(country, "existing-job-id"), `/careers/${country}/jobs/existing-job-id/apply`);
}
const sources = new Set();
const adminPages = {
  "/admin": "app/admin/(panel)/page.tsx",
  "/admin/blogs": "app/admin/(panel)/blogs/page.tsx",
  "/admin/careers": "app/admin/(panel)/careers/page.tsx",
  "/admin/reports": "app/admin/(panel)/reports/page.tsx",
};

const legacyRoutes = JSON.parse(readFileSync(resolve(root, "scripts/legacy-routes.json"), "utf8"));
assert.equal(legacyRoutes.length, 69);
for (const route of legacyRoutes) {
  const destination = routeAliases.find(({ source }) => source === route)?.destination ?? route;
  const pageFile = adminPages[destination] ?? `app${destination === "/" ? "" : destination.replace(/:([a-zA-Z]+)/g, "[$1]")}/page.tsx`;
  assert(existsSync(resolve(root, pageFile)), `Legacy route must keep its exact path: ${route}`);
}

for (const { source, destination } of routeAliases) {
  assert(!sources.has(source), `Duplicate route: ${source}`);
  sources.add(source);
  assert(existsSync(resolve(root, adminPages[destination] ?? `app${destination}/page.tsx`)), `Missing destination: ${destination}`);
  const rewritten = await unstable_getResponseFromNextConfig({ url: `${origin}${source}?ref=routing-check`, nextConfig });
  assert.equal(new URL(getRewrittenUrl(rewritten)).pathname, destination);
  assert.equal(new URL(getRewrittenUrl(rewritten)).searchParams.get("ref"), "routing-check");
  const redirected = await unstable_getResponseFromNextConfig({ url: `${origin}${destination}?ref=routing-check`, nextConfig });
  assert.equal(redirected.status, 308);
  assert.equal(getRedirectUrl(redirected), `${origin}${source}?ref=routing-check`);
}

// Aliases must retain the same login boundary as the existing admin routes.
const session = loadTs(resolve(root, "app/admin/_lib/session.ts"));
const previousSecret = process.env.ADMIN_SESSION_SECRET;
process.env.ADMIN_SESSION_SECRET = "routing-test-secret-used-only-in-this-process";
try {
  const token = session.createSessionToken();
  for (const path of ["/admin-dashboard", "/admin-blogs", "/admin-careers", "/admin-reports", "/admin", "/admin/blogs"]) {
    assert(unstable_doesProxyMatch({ config, nextConfig, url: `${origin}${path}` }));
    const denied = proxy(new NextRequest(`${origin}${path}`));
    assert.equal(getRedirectUrl(denied), `${origin}/admin-login`);
    const invalid = proxy(new NextRequest(`${origin}${path}`, { headers: { cookie: `${session.ADMIN_COOKIE}=invalid` } }));
    assert.equal(getRedirectUrl(invalid), `${origin}/admin-login`);
    const allowed = proxy(new NextRequest(`${origin}${path}`, { headers: { cookie: `${session.ADMIN_COOKIE}=${token}` } }));
    assert.equal(allowed.headers.get("x-middleware-next"), "1");
  }
  for (const path of ["/admin-login", "/admin/login"]) {
    assert(unstable_doesProxyMatch({ config, nextConfig, url: `${origin}${path}` }));
    assert.equal(proxy(new NextRequest(`${origin}${path}`)).headers.get("x-middleware-next"), "1");
    assert.equal(getRedirectUrl(proxy(new NextRequest(`${origin}${path}`, { headers: { cookie: `${session.ADMIN_COOKIE}=${token}` } }))), `${origin}/admin-dashboard`);
  }
  for (const path of ["/", "/seo", "/industries/banking", "/careers/india/jobs/unchanged-id/apply", "/_next/static/app.js", "/images/capyngen-logo.png"]) {
    assert(!unstable_doesProxyMatch({ config, nextConfig, url: `${origin}${path}` }), `Public route must stay public: ${path}`);
  }
} finally {
  if (previousSecret === undefined) delete process.env.ADMIN_SESSION_SECRET;
  else process.env.ADMIN_SESSION_SECRET = previousSecret;
}

console.log(`PASS: all ${legacyRoutes.length} legacy paths, ${routeAliases.length} aliases, page destinations, redirects, query preservation, admin session boundaries, and ${countries.length} country/job URL patterns.`);
