import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
const files = ["src", "scripts"].flatMap((d) =>
  readdirSync(d, { recursive: true })
    .filter((s) => /\.(tsx?|mjs|scss)$/.test(s))
    .map((s) => d + "/" + s),
);
if (!existsSync(".git")) {
  console.log(
    "No Git checkout found. Keeping the build history supplied with this release.",
  );
  process.exit(0);
}
const commits = execFileSync("git", ["log", "--reverse", "--format=%h %s"], {
  encoding: "utf8",
})
  .trim()
  .split("\n");
const phases = [
  "core",
  "layout",
  "hero",
  "field",
  "work",
  "studies",
  "tools",
  "theme",
  "mobile",
  "audit",
].map(
  (s) => commits.find((c) => c.includes("(" + s + "):"))?.split(" ")[0] || "",
);
const read = (p) => readFileSync(p, "utf8");
const scores = ["mobile", "desktop"].flatMap((device) => {
  const file = "reports/" + device + ".json";
  if (!existsSync(file)) return [];
  const report = JSON.parse(read(file));
  return [
    {
      device,
      results: Object.values(report.categories)
        .map((c) => c.title + " " + Math.round(c.score * 100))
        .join(" · "),
    },
  ];
});
const log = {
  commits: commits.length,
  phases,
  components: files.filter((s) => s.endsWith("tsx") && !s.startsWith("src/app"))
    .length,
  lines: files.reduce((n, p) => n + read(p).trim().split("\n").length, 0),
  decisions: read("DECISIONS.md")
    .split("\n")
    .filter((s) => s.startsWith("- "))
    .map((s) => s.slice(2)),
  scores,
};
writeFileSync(
  "src/content/build-log.json",
  JSON.stringify(log, null, 2) + "\n",
);
