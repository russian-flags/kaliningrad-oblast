import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { settlementSlugs, settlements } from "../dist/meta.js";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

for (const settlement of settlements) {
  const sourcePath = join(root, "assets", settlement.slug, "index.svg");
  const builtPath = join(root, "dist", "flags", `${settlement.slug}.svg`);
  const info = await stat(sourcePath);
  const svg = await readFile(sourcePath, "utf8");
  const builtSvg = await readFile(builtPath, "utf8");

  assert.ok(info.isFile(), `${settlement.slug} asset should be a file`);
  assert.ok(info.size > 0, `${settlement.slug} asset should not be empty`);
  assert.match(svg, /<svg[\s>]/i, `${settlement.slug} asset should contain an SVG root`);
  assert.match(svg, /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/i, `${settlement.slug} asset should be standalone`);
  assert.match(svg, /viewBox="[^"]+"/i, `${settlement.slug} asset should be scalable`);
  assert.doesNotMatch(svg, /<(?:image|script|foreignObject)\b|base64|(?:href|src)="(?!#)/i);
  assert.equal(builtSvg, svg, `${settlement.slug} built flag should match its source asset`);
}

assert.equal(settlementSlugs.length, settlements.length);

const catalog = JSON.parse(await readFile(join(root, "assets/sources.json"), "utf8"));
assert.deepEqual(Object.keys(catalog.flags), settlementSlugs);
assert.equal(settlements.length + Object.keys(catalog.excluded).length, 22);
for (const {slug, nameRu} of settlements) {
  const entry = catalog.flags[slug];
  assert.equal(entry.city, nameRu);
  assert.equal(entry.files["index.svg"], entry.source.localSha256);
  assert.match(entry.source.originalSha256, /^[a-f0-9]{64}$/);
  for (const [file, hash] of Object.entries(entry.files)) {
    const bytes = await readFile(join(root, "assets", slug, file));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), hash, slug + "/" + file);
  }
}
