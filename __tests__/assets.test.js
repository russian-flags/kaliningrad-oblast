import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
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
  const ids = new Set(Array.from(svg.matchAll(/\bid="([^"]+)"/g), (match) => match[1]));
  for (const [, id] of svg.matchAll(/(?:href="#|url\(#)([^")]+)/g)) {
    assert.ok(ids.has(id), `${settlement.slug} has an unresolved SVG reference to #${id}`);
  }

  assert.equal(builtSvg, svg, `${settlement.slug} built flag should match its source asset`);
}

const builtFlags = await readdir(join(root, "dist", "flags"));
assert.deepEqual(builtFlags.sort(), settlementSlugs.map((slug) => slug + ".svg").sort());
