import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const path = "src/styles/";
const sass = (() => {
  try {
    return require("sass");
  } catch {
    return null;
  }
})();
for (const f of readdirSync(path).filter(
  (f) => !f.startsWith("_") && f.endsWith(".scss"),
)) {
  const css = sass
    ? sass.compile(path + f).css
    : readFileSync(path + f, "utf8").replace(
        /@use ["']([\w-]+)["'];/g,
        (_, file) => readFileSync(path + "_" + file + ".scss", "utf8"),
      );
  // Send the name's glyphs with the first stylesheet, even on a cold cache.
  const output = css.replace(
    /url\(["']?\.\.\/fonts\/Name\.otf["']?\)/g,
    () =>
      'url("data:font/otf;base64,' +
      readFileSync("src/fonts/Name.otf").toString("base64") +
      '")',
  );
  writeFileSync(path + f.replace(".scss", ".css"), output);
}
