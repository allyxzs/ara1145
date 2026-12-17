import { test } from "node:test"; import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { I18N, pagina } from "../src/pagina.ts";
test("trilingual dictionaries have identical keys",()=>{
  const en=Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(),en); assert.deepEqual(Object.keys(I18N.es).sort(),en);
  for (const l of ["en","pt","es"] as const) for (const k of en) assert.ok((I18N[l] as any)[k].length>0, `${l}.${k}`);
});
test("page has selector, localStorage, EN default",()=>{
  const h=pagina(); assert.ok(h.includes('data-lang="en"')&&h.includes('data-lang="pt"')&&h.includes('data-lang="es"'));
  assert.ok(h.includes("localStorage")&&h.includes('lang="en"'));
});
test("three READMEs exist and cross-link",()=>{
  for (const f of ["README.md","README.pt-BR.md","README.es.md"]) assert.ok(existsSync(f),f);
  const en=readFileSync("README.md","utf-8");
  assert.ok(en.includes("README.pt-BR.md")&&en.includes("README.es.md")&&en.includes("assets/demo.gif"));
  assert.ok(readFileSync("README.pt-BR.md","utf-8").includes("README.md"));
  assert.ok(readFileSync("README.es.md","utf-8").includes("README.md"));
});
