// Optional regeneration of the tiny heading font. This runs only when the
// name or typeface changes, with the OpenType reader already in the lockfile.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import assert from "node:assert/strict";

const require = createRequire(import.meta.url);
const stdlib = dirname(require.resolve("three-stdlib"));
const { parse } = require(join(stdlib, "libs/opentype.cjs"));
const source = readFileSync("src/fonts/Regular.ttf");
const face = parse(
  source.buffer.slice(source.byteOffset, source.byteOffset + source.byteLength),
);
const name =
  readFileSync("src/content/site.ts", "utf8").match(/\bname: "([^"]+)"/)[1] +
  ".";
const characters = [...new Set(name)];
assert(characters.every((c) => face.charToGlyphIndex(c) !== 0));
const small = new face.constructor({
  familyName: "Prithviraj Display",
  styleName: "Regular",
  unitsPerEm: face.unitsPerEm,
  ascender: face.ascender,
  descender: face.descender,
  glyphs: [face.glyphs.get(0), ...characters.map((c) => face.charToGlyph(c))],
  copyright: face.names.copyright.en,
  license: face.names.license.en,
  licenseURL: face.names.licenseURL.en,
});
const buffer = small.toArrayBuffer();
const test = parse(buffer);
for (const c of characters) {
  assert.equal(
    test.charToGlyph(c).advanceWidth,
    face.charToGlyph(c).advanceWidth,
  );
}
writeFileSync("src/fonts/Name.otf", new Uint8Array(buffer));
console.log("Heading font", buffer.byteLength, "bytes");
