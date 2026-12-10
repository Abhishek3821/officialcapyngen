import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const code = ts.transpileModule(readFileSync(new URL("../app/components/contact-quote-form.tsx", import.meta.url), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
const details = { name: "Test Person", email: "test@example.com", phone: "", subject: "Test", message: "A contact enquiry for testing", service: "Web development" };
function formHarness(fetchImpl, valid = true) {
  const states = [];
  let resets = 0;
  const jsx = (type, props) => ({ type, props });
  const react = { useState: (initial) => { const index = states.length; states.push(initial); return [initial, (value) => { states[index] = value; }]; }, useRef: (value) => ({ current: value }) };
  class FormDataStub { get(key) { return details[key]; } }
  const loadedModule = { exports: {} };
  new Function("module", "exports", "require", "fetch", "FormData", code)(loadedModule, loadedModule.exports,
    (name) => name === "react" ? react : { jsx, jsxs: jsx }, fetchImpl, FormDataStub);
  const form = loadedModule.exports.default();
  const event = { preventDefault() {}, currentTarget: { reportValidity: () => valid, reset: () => { resets++; } } };
  return { submit: () => form.props.onSubmit(event), states, resets: () => resets };
}
let calls = 0;
let release;
const success = formHarness(async (url, options) => {
  calls++;
  assert.equal(url, "/api/contact");
  assert.deepEqual(JSON.parse(options.body), details);
  return new Promise((resolve) => { release = () => resolve(Response.json({ success: true })); });
});
const pending = success.submit();
assert.equal(success.states[1], true, "Show loading during submission");
await success.submit();
assert.equal(calls, 1, "Block repeated clicks before the first request completes");
assert.equal(success.resets(), 0);
release();
await pending;
assert.equal(success.resets(), 1);
assert.equal(success.states[0], true);
assert.equal(success.states[1], false);
for (const fetchImpl of [async () => Response.json({ error: "Service unavailable" }, { status: 503 }), async () => { throw new TypeError("Network failed"); }]) {
  const form = formHarness(fetchImpl);
  await form.submit();
  assert.equal(form.resets(), 0, "Errors must preserve entered data");
  assert.equal(form.states[0], false);
  assert.equal(form.states[1], false);
  assert(form.states[2].length > 0);
}
const invalid = formHarness(async () => { throw new Error("Must not send invalid form"); }, false);
await invalid.submit();
assert.equal(invalid.resets(), 0);
console.log("PASS: contact client loading, duplicate-click lock, success-only reset, error data preservation, and validation. Requests mocked; no email sent.");
