import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const origin = process.argv[2] || "http://localhost:3000";
const routes = JSON.parse(readFileSync(new URL("./legacy-routes.json", import.meta.url), "utf8"));
let jobId = "6a54e0fd57ddc4223b4bb2e6";
try {
  const response = await fetch(`${origin}/recruitment-api/jobs/6a47a7e1ec2ba07354500c19?country=India`, { signal: AbortSignal.timeout(15000) });
  const jobs = (await response.json()).data?.jobs;
  if (jobs?.[0]?._id) jobId = jobs[0]._id;
} catch { /* Route patterns can still be checked if recruitment is unavailable. */ }
let index = 0;
let passed = 0;
const failures = [];
const blocked = [];
async function worker() {
  while (index < routes.length) {
    const route = routes[index++];
    if (route.includes(":slug")) { blocked.push("Live blog detail: blog API is needed to obtain an existing slug"); continue; }
    const path = route.replace(":country", "india").replace(":jobId", jobId);
    try {
      const response = await fetch(`${origin}${path}`, { redirect: "manual", signal: AbortSignal.timeout(20000) });
      const expected = route.startsWith("/admin-") && route !== "/admin-login" ? 307 : 200;
      assert.equal(response.status, expected, `${path}: expected ${expected}, got ${response.status}`);
      if (expected === 307) assert.equal(new URL(response.headers.get("location"), origin).pathname, "/admin-login");
      const html = await response.text();
      assert(!html.includes('id="__next_error__"'), `${path}: framework render error`);
      passed++;
    } catch (error) { failures.push(error.message); }
  }
}
await Promise.all([worker(), worker()]);
console.log(JSON.stringify({ routes: routes.length, passed, blocked, failures }, null, 2));
if (failures.length) process.exitCode = 1;
