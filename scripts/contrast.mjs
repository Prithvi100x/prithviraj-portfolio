import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
function lum(hex) {
  return hex
    .match(/../g)
    .map((v) => parseInt(v, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0);
}
const css = readFileSync("src/styles/_tokens.scss", "utf8");
for (const [, block] of css.matchAll(/\{([^}]+)\}/g)) {
  const colors = Object.fromEntries(
    [...block.matchAll(/--([a-z-]+):\s*#([a-f0-9]{6})/gi)].map(([, k, v]) => [
      k,
      v,
    ]),
  );
  for (const base of ["bg", "surface"])
    for (const key of [
      "ink",
      "secondary",
      "muted",
      "pass",
      "fail",
      "ember",
      "aqua",
      "sky",
    ]) {
      const a = lum(colors[base]),
        b = lum(colors[key]),
        ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      console.log(colors[base], key, ratio.toFixed(2));
      assert.ok(ratio >= 4.5);
    }
}
