// Validates sources.json without any dependencies. Run: node scripts/validate.mjs
import { readFileSync } from "node:fs";

const URL_PATTERN =
  /^https:\/\/github\.com\/[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})(?:\/[A-Za-z0-9._-]{1,100})?$/;
const errors = [];
const fail = (message) => errors.push(message);

let data;
try {
  data = JSON.parse(readFileSync(new URL("../sources.json", import.meta.url), "utf8"));
} catch (error) {
  console.error(`sources.json is not valid JSON: ${error.message}`);
  process.exit(1);
}

if (data.schemaVersion !== 1) fail('"schemaVersion" must be 1.');
if (!Array.isArray(data.sources)) fail('"sources" must be an array.');
const sources = Array.isArray(data.sources) ? data.sources : [];
if (sources.length > 200) fail("At most 200 sources are allowed.");

const seen = new Set();
sources.forEach((source, index) => {
  const where = `sources[${index}]`;
  if (typeof source !== "object" || source === null) {
    return fail(`${where} must be an object.`);
  }
  for (const key of Object.keys(source)) {
    if (!["url", "description", "enabled", "private"].includes(key)) {
      fail(`${where} has the unknown property "${key}".`);
    }
  }
  if (typeof source.url !== "string" || !URL_PATTERN.test(source.url)) {
    fail(`${where}.url must look like https://github.com/owner or https://github.com/owner/repository (no trailing slash).`);
  } else {
    const key = source.url.toLowerCase();
    if (seen.has(key)) fail(`${where}.url "${source.url}" is listed twice.`);
    seen.add(key);
  }
  if (source.description !== undefined && (typeof source.description !== "string" || source.description.length > 200)) {
    fail(`${where}.description must be text of at most 200 characters.`);
  }
  for (const flag of ["enabled", "private"]) {
    if (source[flag] !== undefined && typeof source[flag] !== "boolean") {
      fail(`${where}.${flag} must be true or false.`);
    }
  }
});

if (errors.length > 0) {
  console.error(errors.map((e) => `- ${e}`).join("\n"));
  process.exit(1);
}
console.log(`sources.json is valid (${sources.length} sources).`);
