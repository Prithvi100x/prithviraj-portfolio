import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const preview = readFileSync(process.argv[2] || "Prithviraj-Portfolio.html");
const template = readFileSync("scripts/browser-check.html", "utf8");
const output = process.argv[3] || "reports/responsive.html";
mkdirSync("reports", { recursive: true });
writeFileSync(
  output,
  template.replace("SOURCE_PREVIEW_HTML", preview.toString("base64")),
);
console.log(
  "Open " +
    output +
    " in a desktop browser. Leave the tab visible until the summary reads Done.",
);
