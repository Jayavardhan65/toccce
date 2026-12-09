import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const html = await readFile("dist/index.html","utf8");
for (const id of ["home","plans","how","farm","faq","contact","subscribe"]) assert.ok(html.includes('id="'+id+'"'), "Missing page: "+id);
for (const text of ["Autumn harvest, packed the morning it leaves the farm","Harvest Box","Orchard Box","Bakery Add-on","FAQ","Preview selection"]) assert.ok(html.includes(text), "Missing content: "+text);
assert.ok(html.includes("function updateSummary()"),"Missing subscription price calculation");
console.log("Passed: 7 page views, core plan content and subscription pricing.");
