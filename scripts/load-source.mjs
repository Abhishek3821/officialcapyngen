import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);

export function sourceLoader({ fetch: fetchImpl = globalThis.fetch, modules = {} } = {}) {
  const cache = new Map();
  function load(path) {
    let filename = resolve(root, path);
    if (!existsSync(filename)) filename = [".ts", ".tsx", ".js"].map((suffix) => filename + suffix).find(existsSync);
    if (!filename) throw new Error(`Source module not found: ${path}`);
    if (cache.has(filename)) return cache.get(filename).exports;
    const loadedModule = { exports: {} };
    cache.set(filename, loadedModule);
    const code = ts.transpileModule(readFileSync(filename, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    }).outputText;
    const localRequire = (name) => name in modules ? modules[name]
      : name.startsWith(".") ? load(resolve(dirname(filename), name)) : require(name);
    new Function("require", "module", "exports", "fetch", code)(localRequire, loadedModule, loadedModule.exports, fetchImpl);
    return loadedModule.exports;
  }
  return load;
}
