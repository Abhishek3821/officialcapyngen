import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync(new URL("../app/api/contact/route.ts", import.meta.url), "utf8");
const code = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const sample = {
  name: "  Test Multiple Names  ", email: "test@example.com", phone: "+91 98765 43210",
  subject: "Test enquiry", service: "Web development", message: "Testing the contact form with a mocked upstream only.",
};
let calls = 0;
function handler(reply) {
  const loadedModule = { exports: {} };
  new Function("module", "exports", "fetch", code)(loadedModule, loadedModule.exports, async (url, options) => {
    calls++;
    assert.equal(url, "https://api.capyngen.com/api/contact");
    assert.equal(options.method, "POST");
    assert.equal(options.headers["Content-Type"], "application/json");
    assert.equal(options.cache, "no-store");
    assert.equal(options.redirect, "error");
    assert(options.signal instanceof AbortSignal);
    assert.deepEqual(JSON.parse(options.body), {
      firstName: "Test", lastName: "Multiple Names", email: sample.email,
      phoneNumber: sample.phone, topic: "Web Development",
      message: `Subject: ${sample.subject}\nService: ${sample.service}\n\n${sample.message}`,
    });
    if (reply instanceof Error) throw reply;
    return reply;
  });
  return loadedModule.exports.POST;
}
function request(body = sample, headers = { "Content-Type": "application/json" }) {
  return new Request("http://localhost/api/contact", { method: "POST", headers, body: JSON.stringify(body) });
}

const success = handler(Response.json({ success: true, message: "Accepted" }));
assert.deepEqual(await (await success(request())).json(), { success: true });
assert.equal(calls, 1);
const acceptedCalls = calls;
for (const invalid of [null, [], {}, { ...sample, name: "   " }, { ...sample, email: "invalid" },
  { ...sample, subject: " " }, { ...sample, service: "Unrecognised" }, { ...sample, message: "short" },
  { ...sample, phone: "invalid" }, { ...sample, message: "x".repeat(5001) }]) {
  assert.equal((await success(request(invalid))).status, 400);
}
assert.equal((await success(request(sample, { "Content-Type": "text/plain" }))).status, 415);
assert.equal((await success(new Request("http://localhost/api/contact", {
  method: "POST", headers: { "Content-Type": "application/json" }, body: "{bad json",
}))).status, 400);
assert.equal((await success(request({ ...sample, message: "x".repeat(17000) }))).status, 413);
assert.equal(calls, acceptedCalls, "Invalid enquiries must never reach the email API");

for (const [upstream, expected] of [
  [Response.json({ message: "Rejected" }, { status: 400 }), 502],
  [Response.json({ message: "Internal failure" }, { status: 500 }), 502],
  [Response.json({ message: "Rate limited" }, { status: 429 }), 429],
  [Response.json({ success: false }), 502],
  [Response.json({ error: "Delivery rejected" }), 502],
  [new Response("<html>Not the API</html>"), 502],
  [new Error("Network unavailable"), 503],
]) {
  const before = calls;
  const response = await handler(upstream)(request());
  assert.equal(response.status, expected);
  const result = await response.json();
  assert.equal(typeof result.error, "string");
  assert.notEqual(result.success, true, "A failed request must not show success");
  assert.equal(calls, before + 1, "No automatic retries that could send duplicate enquiries");
}
console.log("PASS: API payload, validation, successful acceptance, upstream rejection, rate limits, malformed responses, network failure, and no automatic retries. No real emails sent.");
